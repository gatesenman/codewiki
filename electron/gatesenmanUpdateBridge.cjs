'use strict';
/**
 * Drop-in Electron bridge: version check + download latest Release asset + copyright About.
 * Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）
 *
 * Usage from main:
 *   const { registerGatesenmanUpdates } = require('./gatesenmanUpdateBridge.cjs');
 *   registerGatesenmanUpdates({ app, BrowserWindow, Menu, dialog, shell, ipcMain, owner:'gatesenman', repo:'gitloom' });
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { checkForUpdate, COPYRIGHT } = require('./githubReleaseUpdate.js');

async function downloadToTemp(url, filename) {
  const dest = path.join(os.tmpdir(), filename || path.basename(new URL(url).pathname) || 'update.bin');
  const res = await fetch(url, {
    headers: { 'User-Agent': 'gatesenman-updater', Accept: 'application/octet-stream' },
    redirect: 'follow',
    signal: AbortSignal.timeout(600000),
  });
  if (!res.ok) throw new Error(`下载失败 HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return dest;
}

function registerGatesenmanUpdates(opts) {
  const {
    app,
    Menu,
    dialog,
    shell,
    ipcMain,
    owner = 'gatesenman',
    repo,
    productName,
  } = opts;
  if (!app || !repo) throw new Error('registerGatesenmanUpdates requires app and repo');
  const title = productName || repo;

  async function doCheck() {
    return checkForUpdate({ owner, repo, currentVersion: app.getVersion() });
  }

  async function doUpdateFlow(fromMenu = true) {
    const info = await doCheck();
    if (!info.ok) {
      if (fromMenu && dialog) {
        await dialog.showMessageBox({
          type: 'warning',
          title: `${title} — 检查更新`,
          message: info.message,
          detail: COPYRIGHT,
        });
      }
      return info;
    }
    if (!info.available) {
      if (fromMenu && dialog) {
        await dialog.showMessageBox({
          type: 'info',
          title: `${title} — 检查更新`,
          message: info.message,
          detail: `当前版本：${info.current}\n最新版本：${info.latest || info.current}\n\n${COPYRIGHT}`,
        });
      }
      return info;
    }
    const buttons = info.downloadUrl
      ? ['下载并打开安装包', '打开 Release 页面', '取消']
      : ['打开 Release 页面', '取消'];
    let choice = 0;
    if (fromMenu && dialog) {
      const r = await dialog.showMessageBox({
        type: 'info',
        title: `${title} — 发现新版本`,
        message: info.message,
        detail: `当前：${info.current}\n最新：${info.latest}\n资源：${info.assetName || '（无匹配安装包，将打开发布页）'}\n\n${COPYRIGHT}`,
        buttons,
        defaultId: 0,
        cancelId: buttons.length - 1,
      });
      choice = r.response;
    }
    if (info.downloadUrl && choice === 0) {
      try {
        const file = await downloadToTemp(info.downloadUrl, info.assetName || undefined);
        if (shell?.openPath) {
          const err = await shell.openPath(file);
          if (err && shell.openExternal) await shell.openExternal(info.releaseUrl || info.downloadUrl);
        } else if (shell?.openExternal) {
          await shell.openExternal(info.downloadUrl);
        }
      } catch (e) {
        if (shell?.openExternal && info.releaseUrl) await shell.openExternal(info.releaseUrl);
        if (dialog) {
          await dialog.showMessageBox({
            type: 'error',
            title: `${title} — 更新失败`,
            message: String(e && e.message ? e.message : e),
            detail: '已尝试打开 Release 页面作为回退。\n' + COPYRIGHT,
          });
        }
      }
      return info;
    }
    if (shell?.openExternal && info.releaseUrl) {
      const openIdx = info.downloadUrl ? 1 : 0;
      if (!fromMenu || choice === openIdx) await shell.openExternal(info.releaseUrl);
    }
    return info;
  }

  async function showAbout() {
    if (!dialog) return;
    await dialog.showMessageBox({
      type: 'info',
      title: `关于 ${title}`,
      message: `${title} v${app.getVersion()}`,
      detail: `${COPYRIGHT}\n仓库：https://github.com/${owner}/${repo}\n发布：https://github.com/${owner}/${repo}/releases`,
    });
  }

  if (ipcMain && typeof ipcMain.handle === 'function') {
    ipcMain.handle('gatesenman:check-update', async () => doCheck());
    ipcMain.handle('gatesenman:run-update', async () => doUpdateFlow(false));
    ipcMain.handle('gatesenman:about', async () => {
      await showAbout();
      return { version: app.getVersion(), copyright: COPYRIGHT };
    });
    ipcMain.handle('gatesenman:copyright', async () => COPYRIGHT);
  }

  function buildHelpSubmenu() {
    return [
      { label: '检查更新…', click: () => { void doUpdateFlow(true); } },
      { label: '关于', click: () => { void showAbout(); } },
      { type: 'separator' },
      {
        label: '打开 GitHub Release',
        click: () => {
          if (shell?.openExternal) void shell.openExternal(`https://github.com/${owner}/${repo}/releases/latest`);
        },
      },
    ];
  }

  function installMenu() {
    if (!Menu) return;
    try {
      const help = {
        label: '帮助',
        submenu: buildHelpSubmenu(),
      };
      const existing = Menu.getApplicationMenu();
      if (existing) {
        const items = existing.items.map((i) => {
          // rebuild shallow template from existing is hard; append Help if missing
          return { label: i.label, submenu: i.submenu };
        });
        const hasHelp = items.some((i) => /帮助|Help/.test(String(i.label || '')));
        if (hasHelp) {
          // Rebuild menu with Help items augmented
          const template = [];
          for (const item of existing.items) {
            const label = String(item.label || '');
            if (/帮助|Help/.test(label)) {
              const sub = (item.submenu?.items || []).map((s) => ({
                label: s.label,
                type: s.type,
                role: s.role,
                click: s.click,
                accelerator: s.accelerator,
                enabled: s.enabled,
              }));
              // avoid duplicates
              if (!sub.some((s) => /检查更新/.test(String(s.label || '')))) {
                sub.unshift(...buildHelpSubmenu(), { type: 'separator' });
              }
              template.push({ label, submenu: sub });
            } else {
              template.push(item);
            }
          }
          Menu.setApplicationMenu(Menu.buildFromTemplate(template));
          return;
        }
        Menu.setApplicationMenu(Menu.buildFromTemplate([...existing.items, help]));
        return;
      }
      // Minimal default menu with Help
      Menu.setApplicationMenu(
        Menu.buildFromTemplate([
          ...(process.platform === 'darwin'
            ? [{ label: app.name, submenu: [{ role: 'about' }, { type: 'separator' }, { role: 'quit' }] }]
            : []),
          { label: '文件', submenu: [{ role: 'quit', label: '退出' }] },
          { label: '编辑', submenu: [{ role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }] },
          help,
        ])
      );
    } catch (e) {
      console.warn('[gatesenman-update] installMenu failed', e);
    }
  }

  // Defer until app ready when possible
  if (app.isReady && app.isReady()) installMenu();
  else if (app.whenReady) app.whenReady().then(installMenu).catch(() => installMenu());
  else installMenu();

  return { doCheck, doUpdateFlow, showAbout, COPYRIGHT };
}

module.exports = { registerGatesenmanUpdates, downloadToTemp, COPYRIGHT };

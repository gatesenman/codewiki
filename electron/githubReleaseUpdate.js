/**
 * GitHub Releases version check + online update helpers (CommonJS).
 * Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）
 */
'use strict';

function normalizeVersion(v) {
  return String(v || '')
    .trim()
    .replace(/^v/i, '')
    .split(/[+\-]/)[0]
    .trim();
}

function compareVersions(a, b) {
  const pa = normalizeVersion(a)
    .split('.')
    .map((x) => parseInt(x, 10) || 0);
  const pb = normalizeVersion(b)
    .split('.')
    .map((x) => parseInt(x, 10) || 0);
  const n = Math.max(pa.length, pb.length);
  for (let i = 0; i < n; i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}

function pickAsset(assets, platform = process.platform) {
  const list = Array.isArray(assets) ? assets : [];
  const names = list.map((a) => ({ a, n: String(a.name || '').toLowerCase() }));
  const prefer = [];
  if (platform === 'win32') {
    prefer.push((n) => n.endsWith('.exe') && /setup|installer|nsis/.test(n));
    prefer.push((n) => n.endsWith('.exe'));
    prefer.push((n) => n.endsWith('.msi'));
    prefer.push((n) => n.endsWith('.zip') && !/mac|darwin|linux|arm64|source/.test(n));
  } else if (platform === 'darwin') {
    prefer.push((n) => n.endsWith('.dmg'));
    prefer.push((n) => n.endsWith('.pkg'));
    prefer.push((n) => n.endsWith('.zip') && /mac|darwin/.test(n));
  } else {
    prefer.push((n) => n.endsWith('.AppImage'));
    prefer.push((n) => n.endsWith('.deb'));
    prefer.push((n) => n.endsWith('.rpm'));
    prefer.push((n) => n.endsWith('.tar.gz'));
  }
  for (const pred of prefer) {
    const hit = names.find((x) => pred(x.n));
    if (hit) return hit.a;
  }
  return list.find((a) => a && a.browser_download_url) || null;
}

async function fetchLatestRelease(owner, repo, fetchImpl = fetch) {
  const url = `https://api.github.com/repos/${owner}/${repo}/releases/latest`;
  const res = await fetchImpl(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': `${repo}-update-check`,
      'X-GitHub-Api-Version': '2022-11-28',
    },
    signal: AbortSignal.timeout(20000),
  });
  if (res.status === 404) {
    return { ok: false, message: '尚未发布 GitHub Release' };
  }
  if (!res.ok) {
    return { ok: false, message: `检查更新失败：HTTP ${res.status}` };
  }
  const data = await res.json();
  return { ok: true, data };
}

/**
 * @param {{ owner: string, repo: string, currentVersion: string, fetchImpl?: typeof fetch, platform?: NodeJS.Platform }} opts
 */
async function checkForUpdate(opts) {
  const current = String(opts.currentVersion || '').replace(/^v/i, '');
  const result = await fetchLatestRelease(opts.owner, opts.repo, opts.fetchImpl);
  if (!result.ok) {
    return { ok: false, current, available: false, message: result.message };
  }
  const data = result.data;
  const latest = String(data.tag_name || data.name || '').replace(/^v/i, '');
  if (!latest) {
    return { ok: false, current, available: false, message: '最新 Release 缺少版本号' };
  }
  const available = compareVersions(latest, current) > 0;
  const asset = pickAsset(data.assets || [], opts.platform);
  return {
    ok: true,
    current,
    latest,
    available,
    notes: data.body || '',
    releaseUrl: data.html_url,
    assetName: asset ? asset.name : null,
    downloadUrl: asset ? asset.browser_download_url : null,
    message: available
      ? `发现新版本 ${latest}（当前 ${current}）`
      : `已是最新版本（${current}）`,
  };
}

module.exports = {
  compareVersions,
  normalizeVersion,
  pickAsset,
  fetchLatestRelease,
  checkForUpdate,
  COPYRIGHT: 'Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）',
};

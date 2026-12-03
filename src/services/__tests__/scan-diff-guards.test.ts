import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { generateUnifiedDiff } from '../diff-utils.ts'
import { scanSecurity } from '../security-scan.ts'

describe('diff and security scan guards', () => {
  it('treats CRLF and LF only line-ending differences as identical', () => {
    const original = 'alpha\r\nbeta\r\ngamma\r\n'
    const modified = 'alpha\nbeta\ngamma\n'
    const diff = generateUnifiedDiff(original, modified, 'src/app.ts')
    const changes = diff.filter((l) => l.type === 'add' || l.type === 'remove')
    assert.equal(changes.length, 0, `expected no add/remove, got ${JSON.stringify(diff)}`)
  })

  it('detects JSON-quoted password and api_key assignments', () => {
    const report = scanSecurity([{
      path: 'src/config.ts',
      content: 'const cfg = {"password": "s3cret-value", "api_key": "live-abcdef"}\n',
    }])
    const secrets = report.findings.filter((f) => f.rule === 'hardcoded-secret')
    assert.ok(secrets.length >= 1, `expected hardcoded-secret, got ${JSON.stringify(report.findings)}`)
  })

  it('detects backtick-quoted token assignments', () => {
    const report = scanSecurity([{
      path: 'src/auth.ts',
      content: 'const auth_token = `abcd123456`\n',
    }])
    const secrets = report.findings.filter((f) => f.rule === 'hardcoded-secret')
    assert.ok(secrets.length >= 1, `expected hardcoded-secret for backticks, got ${JSON.stringify(report.findings)}`)
  })

  it('skips Windows node_modules paths as noise', () => {
    const report = scanSecurity([{
      path: 'C:\\proj\\node_modules\\pkg\\index.js',
      content: 'eval(userInput)\nconst password = "s3cret-value"\n',
    }])
    assert.equal(report.filesScanned, 0)
    assert.equal(report.findings.length, 0)
  })

  it('does not flag loopback IPv6 or case-variant localhost http URLs', () => {
    const report = scanSecurity([{
      path: 'src/dev.ts',
      content: [
        'const a = "http://[::1]:8080/health"',
        'const b = "HTTP://LOCALHOST:3000/"',
        'const c = "http://example.com/api"',
      ].join('\n') + '\n',
    }])
    const http = report.findings.filter((f) => f.rule === 'http-url')
    assert.equal(http.length, 1, `expected only example.com, got ${JSON.stringify(http)}`)
    assert.ok(http[0].snippet.includes('example.com'))
  })
})

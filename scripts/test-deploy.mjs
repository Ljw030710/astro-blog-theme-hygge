import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { deploy } from './deploy.mjs';

const url = 'https://github.com/example/hygge.git';
const env = { DEPLOY_REPO: url };

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'hygge-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dist = path.join(root, 'dist');
  fs.mkdirSync(dist);
  fs.writeFileSync(path.join(dist, 'index.html'), 'first build');
  return { root, dist };
}

const unexpectedGit = () => assert.fail('unexpected Git invocation');

test('only explicit GitHub repositories and gh-pages are allowed', t => {
  const { root } = fixture(t);
  for (const bad of ['', '-x', 'git@github.com:a/b ; echo', 'https://user:token@github.com/a/b', 'https://github.com/example/..']) {
    assert.throws(() => deploy({ root, env: { DEPLOY_REPO: bad } }, unexpectedGit), /DEPLOY_REPO/);
  }
  assert.throws(() => deploy({ root, env: { ...env, DEPLOY_BRANCH: 'main' } }, unexpectedGit), /DEPLOY_BRANCH/);
  deploy({ root, env: { DEPLOY_REPO: 'git@github.com:example/demo.git' }, checkOnly: true }, unexpectedGit);
  fs.mkdirSync(path.join(root, '.git'));
  assert.throws(() => deploy({ root, env }, () => 'gh-pages'), /源码/);
});

test('preflight rejects links and nested repos without deleting them', t => {
  const { root, dist } = fixture(t);
  fs.symlinkSync(root, path.join(dist, 'link'), 'junction');
  assert.throws(() => deploy({ root, env, checkOnly: true }, unexpectedGit), /dist/);
  fs.unlinkSync(path.join(dist, 'link'));
  fs.mkdirSync(path.join(dist, '.git'));
  assert.throws(() => deploy({ root, env, checkOnly: true }, unexpectedGit), /dist/);
  assert.ok(fs.existsSync(path.join(dist, '.git')));
});

test('missing homepage or stray environment files stop before any remote operation', t => {
  const { root, dist } = fixture(t);
  fs.unlinkSync(path.join(dist, 'index.html'));
  assert.throws(() => deploy({ root, env }, unexpectedGit), /index.html/);
  fs.writeFileSync(path.join(dist, '.env.local'), '');
  assert.throws(() => deploy({ root, env, checkOnly: true }, unexpectedGit), /环境文件/);
});

test('unknown or protected remote history cannot be replaced', t => {
  const { root } = fixture(t);
  for (const refs of ['', 'ref: refs/heads/gh-pages\tHEAD', 'ref: refs/heads/main\tHEAD\nabc\trefs/heads/gh-pages']) {
    assert.throws(() => deploy({ root, env }, (_, cmd) => {
      if (cmd === 'ls-remote') return refs;
      if (['init', 'fetch', 'reset', 'log'].includes(cmd)) return '';
      assert.fail(cmd);
    }), /默认分支|保护原有内容/);
  }
});

test('local artifact history is fast-forwarded, unchanged builds are skipped, no push executed', t => {
  const { root, dist } = fixture(t);
  const snapshots = [];
  const git = (cwd, ...args) => {
    if (args[0] === 'ls-remote') {
      return 'ref: refs/heads/main\tHEAD' + (snapshots.length ? '\nabc\trefs/heads/gh-pages' : '');
    }
    if (args[0] === 'push') {
      assert.deepEqual(args, ['push', url, 'HEAD:refs/heads/gh-pages']);
      const dest = path.join(root, 'revision-' + snapshots.length);
      fs.cpSync(cwd, dest, { recursive: true });
      snapshots.push(dest);
      return '';
    }
    // All Git commands operate exclusively on disposable local repositories.
    if (args[0] === 'fetch') args[2] = snapshots.at(-1);
    assert.ok(!args.includes(url));
    return execFileSync('git', args, {
      cwd, encoding: 'utf8', stdio: 'pipe',
      env: { PATH: process.env.PATH, HOME: root, GIT_CONFIG_NOSYSTEM: '1', GIT_ALLOW_PROTOCOL: 'file' },
    }).trim();
  };
  deploy({ root, env }, git);
  deploy({ root, env }, git);
  assert.equal(snapshots.length, 1);
  fs.writeFileSync(path.join(dist, 'index.html'), 'updated');
  deploy({ root, env }, git);
  assert.equal(snapshots.length, 2);
  assert.equal(git(snapshots[1], 'rev-parse', 'HEAD^'), git(snapshots[0], 'rev-parse', 'HEAD'));
  assert.equal(git(snapshots[1], 'show', 'HEAD:index.html'), 'updated');
  assert.deepEqual(fs.readdirSync(dist), ['index.html']);
});

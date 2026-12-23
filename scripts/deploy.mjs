#!/usr/bin/env node
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const configPath = path.resolve('src/config/site.config.ts');
const configRaw = fs.readFileSync(configPath, 'utf8');

const repoMatch = configRaw.match(/deployRepo:\s*['"]([^'"]+)['"]/);
const branchMatch = configRaw.match(/deployBranch:\s*['"]([^'"]+)['"]/);
const authorMatch = configRaw.match(/author:\s*['"]([^'"]+)['"]/);

const repoUrl = process.env.DEPLOY_REPO || (repoMatch ? repoMatch[1] : '');
const branch = process.env.DEPLOY_BRANCH || (branchMatch ? branchMatch[1] : 'main');
const author = authorMatch ? authorMatch[1] : 'blog-deployer';

if (!repoUrl || repoUrl.includes('your-username')) {
  console.error('请先在 src/config/site.config.ts 中将 deployRepo 修改为你自己的 GitHub Pages 仓库地址！');
  process.exit(1);
}

if (!fs.existsSync(distDir)) {
  console.error('未找到 dist 目录，请先执行 npm run build');
  process.exit(1);
}

fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

const run = (cmd) => execSync(cmd, { cwd: distDir, stdio: 'inherit' });
const gitDir = path.join(distDir, '.git');

try {
  if (fs.existsSync(gitDir)) {
    fs.rmSync(gitDir, { recursive: true, force: true });
  }

  run(`git init -b ${branch}`);
  run('git add -A');
  const stamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
  run(`git -c user.name="${author}" -c user.email="noreply@users.noreply.github.com" commit -m "Site updated: ${stamp}"`);
  run(`git push -f ${repoUrl} ${branch}:${branch}`);
  console.log(`已成功构建并部署至 ${repoUrl} (${branch})`);
} finally {
  if (fs.existsSync(gitDir)) {
    fs.rmSync(gitDir, { recursive: true, force: true });
  }
}

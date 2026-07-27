import git from 'isomorphic-git';
import http from 'isomorphic-git/http/node';
import fs from 'fs';
import path from 'path';

const dir = process.cwd();

async function runGitPipeline() {
  console.log('⚡ Initializing Git repository in:', dir);
  await git.init({ fs, dir });

  console.log('📁 Staging all project files...');
  
  // List files to add (excluding node_modules and dist)
  async function addFilesRecursively(currentDir, relativePath = '') {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') {
        continue;
      }
      const fullPath = path.join(currentDir, entry.name);
      const relPath = path.join(relativePath, entry.name).replace(/\\/g, '/');

      if (entry.isDirectory()) {
        await addFilesRecursively(fullPath, relPath);
      } else {
        await git.add({ fs, dir, filepath: relPath });
      }
    }
  }

  await addFilesRecursively(dir);
  console.log('✓ All files staged.');

  console.log('✍️ Creating initial commit...');
  const sha = await git.commit({
    fs,
    dir,
    author: {
      name: 'Backspace Tech Labs',
      email: 'dev@backspacetechlabs.com'
    },
    message: 'feat: Initial release of Backspace Tech Labs website with Anti-AI Tactile Brutalism design system'
  });

  console.log(`✓ Commit created with SHA: ${sha}`);

  // Add remote origin
  await git.addRemote({
    fs,
    dir,
    remote: 'origin',
    url: 'https://github.com/backspacetechlabs/BACKSPACETECHLABS.COM.git',
    force: true
  });

  console.log('✓ Remote "origin" configured to: https://github.com/backspacetechlabs/BACKSPACETECHLABS.COM.git');
}

runGitPipeline().catch((err) => {
  console.error('❌ Error during Git operations:', err);
});

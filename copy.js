const fs = require('fs');
const path = require('path');

function copyFolderSync(from, to) {
  if (!fs.existsSync(to)) {
    fs.mkdirSync(to, { recursive: true });
  }
  const elements = fs.readdirSync(from);
  for (const element of elements) {
    const fromPath = path.join(from, element);
    const toPath = path.join(to, element);
    const stat = fs.statSync(fromPath);
    if (stat.isFile()) {
      fs.copyFileSync(fromPath, toPath);
    } else if (stat.isDirectory()) {
      copyFolderSync(fromPath, toPath);
    }
  }
}

const root = __dirname;
const srcDir = path.join(root, 'new_folder');
const goaDir = path.join(root, 'goa');
const pubDir = path.join(root, 'public', 'goa');

console.log('Copying to goa...');
copyFolderSync(srcDir, goaDir);
console.log('Copying to public/goa...');
copyFolderSync(srcDir, pubDir);
console.log('Done!');

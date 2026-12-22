const fs = require('fs');
const path = require('path');

const sourceDirectory = __dirname;
const outputDirectory = path.join(sourceDirectory, 'dist');
const includedExtensions = new Set(['.html', '.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico']);
const excludedDirectories = new Set(['.git', 'node_modules', 'dist']);

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const entry of fs.readdirSync(sourceDirectory, { withFileTypes: true })) {
  if (entry.isDirectory()) {
    if (!excludedDirectories.has(entry.name)) {
      copyDirectory(path.join(sourceDirectory, entry.name), path.join(outputDirectory, entry.name));
    }
  } else if (includedExtensions.has(path.extname(entry.name).toLowerCase())) {
    fs.copyFileSync(path.join(sourceDirectory, entry.name), path.join(outputDirectory, entry.name));
  }
}

function copyDirectory(source, destination) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      if (!excludedDirectories.has(entry.name)) copyDirectory(sourcePath, destinationPath);
    } else if (includedExtensions.has(path.extname(entry.name).toLowerCase())) {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

console.log('Static site built in dist/');

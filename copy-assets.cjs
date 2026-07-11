const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'public');
const destDir = path.join(srcDir, 'build');

// Create build directory if it doesn't exist
if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

// Files to copy
const filesToCopy = ['favicon.ico', 'sw.js', 'site.webmanifest'];

filesToCopy.forEach(file => {
    const srcPath = path.join(srcDir, file);
    const destPath = path.join(destDir, file);
    
    if (fs.existsSync(srcPath)) {
        console.log(`Copying ${file} to public/build/`);
        fs.copyFileSync(srcPath, destPath);
    } else {
        console.warn(`Warning: source file ${srcPath} does not exist.`);
    }
});

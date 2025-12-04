// optimize-assets.js - Run this before deploying
const fs = require('fs');
const path = require('path');

console.log('🔧 Optimizing assets for production...');

// Minify CSS (simple version)
function minifyCSS(filePath) {
    try {
        let css = fs.readFileSync(filePath, 'utf8');
        css = css
            .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
            .replace(/\s+/g, ' ') // Remove extra spaces
            .replace(/;\s*/g, ';') // Remove spaces after semicolons
            .replace(/:\s*/g, ':') // Remove spaces after colons
            .replace(/\s*{\s*/g, '{') // Remove spaces around {
            .replace(/\s*}\s*/g, '}') // Remove spaces around }
            .trim();
        
        fs.writeFileSync(filePath, css);
        console.log(`✅ Minified: ${filePath}`);
    } catch (error) {
        console.error(`❌ Error minifying ${filePath}:`, error.message);
    }
}

// Minify JS (simple version)
function minifyJS(filePath) {
    try {
        let js = fs.readFileSync(filePath, 'utf8');
        js = js
            .replace(/\/\/.*$/gm, '') // Remove single-line comments
            .replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
            .replace(/\s+/g, ' ') // Remove extra spaces
            .replace(/\n/g, ' ') // Remove newlines
            .trim();
        
        fs.writeFileSync(filePath, js);
        console.log(`✅ Minified: ${filePath}`);
    } catch (error) {
        console.error(`❌ Error minifying ${filePath}:`, error.message);
    }
}

// Create backup before minifying
function createBackup(filePath) {
    const backupPath = filePath + '.backup';
    fs.copyFileSync(filePath, backupPath);
}

// Optimize CSS files
const cssFiles = [
    'css/styles.css',
    'css/toast.css'
];

// Optimize JS files
const jsFiles = [
    'js/main.js',
    'js/auth.js',
    'js/toast.js'
];

console.log('📁 Creating backups...');
[...cssFiles, ...jsFiles].forEach(file => {
    if (fs.existsSync(file)) {
        createBackup(file);
    }
});

console.log('🎨 Minifying CSS files...');
cssFiles.forEach(file => {
    if (fs.existsSync(file)) {
        minifyCSS(file);
    }
});

console.log('⚡ Minifying JS files...');
jsFiles.forEach(file => {
    if (fs.existsSync(file)) {
        minifyJS(file);
    }
});

console.log('🎉 Optimization complete!');
console.log('⚠️  Backups created as .backup files. Review changes before committing.');
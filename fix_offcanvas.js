const fs = require('fs');
const path = require('path');

const dir = 'd:/August Websites/Catering Company for Weddings & Events';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const indexHtml = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

// Extract offcanvas block
const offcanvasMatch = indexHtml.match(/<!-- Mobile Offcanvas Menu -->[\s\S]*?id="mobileMenu"[\s\S]*?<\/div>\s*<\/div>/);

if (!offcanvasMatch) {
    console.log("Could not find offcanvas in index.html");
    process.exit(1);
}

const offcanvasCode = offcanvasMatch[0];

files.forEach(file => {
    if (file === 'index.html') return;
    
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // If file doesn't have offcanvas but has a navbar
    if (!content.includes('id="mobileMenu"') && content.includes('</nav>')) {
        console.log(`Adding offcanvas to ${file}`);
        content = content.replace(/(<\/nav>)/, `$1\n\n    ${offcanvasCode}`);
        fs.writeFileSync(filePath, content, 'utf8');
    }
});

console.log('Done');

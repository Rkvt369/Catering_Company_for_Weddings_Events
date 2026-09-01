const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
let count = 0;

for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    
    // Pattern to match the <li> containing theme and rtl buttons, the </ul>, and the <div class="... gap-3">
    const regexDesktop = /<li class="nav-item d-flex align-items-center ms-lg-3 gap-2 mt-3 mt-lg-0">([\s\S]*?)<\/li>\s*<\/ul>\s*<div class="d-flex align-items-center gap-3">/g;
    
    if (regexDesktop.test(content)) {
        content = content.replace(regexDesktop, (match, buttonsContent) => {
            return `</ul>\n                <div class="d-flex align-items-center gap-3">\n                    <div class="d-flex align-items-center gap-2">\n${buttonsContent}                    </div>`;
        });
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated ${file}`);
        count++;
    }
}
console.log(`Total files updated: ${count}`);

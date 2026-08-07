const fs = require('fs');
const path = require('path');

const dir = 'd:/August Websites/Catering Company for Weddings & Events';
const files = [
    'index.html', 'home-2.html', 'about.html', 'services.html', 
    'wedding-catering.html', 'event-catering.html', 'menu.html', 
    'packages.html', 'gallery.html', 'contact.html', 'login.html', 'register.html'
];

files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');

        const buttonsHTML = `
                    <li class="nav-item d-flex align-items-center ms-lg-3 gap-2 mt-3 mt-lg-0">
                        <button id="theme-toggle" class="btn btn-sm btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center p-2" style="width:36px; height:36px;" onclick="toggleTheme()">
                            <i data-lucide="moon" class="theme-icon" style="width:16px;"></i>
                        </button>
                        <button id="rtl-toggle" class="btn btn-sm btn-outline-secondary rounded-pill d-flex align-items-center justify-content-center px-3" style="height:36px; font-weight:600; font-size:12px;" onclick="toggleRTL()">
                            RTL
                        </button>
                    </li>`;

        if (!content.includes('id="theme-toggle"')) {
            content = content.replace(/(<li class="nav-item"><a class="nav-link"[^>]*>Contact<\/a><\/li>)\s*(<\/ul>)/i, `$1\n${buttonsHTML}\n                $2`);
            
            if (file === 'login.html' || file === 'register.html') {
                content = content.replace(/(<a href="index\.html" class="btn-outline-luxury"[^>]*>Back to Home<\/a>)/i, `$1\n                <button id="theme-toggle" class="btn btn-sm btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center p-2" style="width:36px; height:36px;" onclick="toggleTheme()"><i data-lucide="moon" class="theme-icon" style="width:16px;"></i></button>\n                <button id="rtl-toggle" class="btn btn-sm btn-outline-secondary rounded-pill d-flex align-items-center justify-content-center px-3" style="height:36px; font-weight:600; font-size:12px;" onclick="toggleRTL()">RTL</button>`);
            }
        }
        
        fs.writeFileSync(filePath, content, 'utf8');
    }
});

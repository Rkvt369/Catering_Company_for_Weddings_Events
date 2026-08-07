const fs = require('fs');
const files = ['about.html', 'home-2.html', 'menu.html', 'packages.html', 'services.html', 'event-catering.html', 'wedding-catering.html'];
const targetContent =                 <div class="d-flex align-items-center gap-3">
                    <a href="login.html" class="btn btn-sm btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center p-2" style="width:36px; height:36px;"><i data-lucide="user" style="width:16px;"></i></a>
                    <a href="contact.html" class="btn-luxury">Get Free Quote</a>
                </div>;
const replacementContent =                 <div class="d-flex align-items-center gap-3">
                    <a href="login.html" class="btn-luxury">LOGIN</a>
                </div>;

files.forEach(file => {
    try {
        let content = fs.readFileSync(file, 'utf8');
        if (content.includes(targetContent)) {
            content = content.replace(targetContent, replacementContent);
            fs.writeFileSync(file, content, 'utf8');
            console.log('Updated ' + file);
        } else {
            console.log('Content not found in ' + file);
        }
    } catch (e) {
        console.error('Error processing ' + file + ': ' + e.message);
    }
});

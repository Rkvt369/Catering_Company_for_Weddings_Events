const fs = require('fs');
const files = [
    'index.html', 'home-2.html', 'about.html', 'wedding-catering.html', 
    'event-catering.html', 'menu.html', 'packages.html', 'gallery.html', 'contact.html'
];
files.forEach(file => {
    if (!fs.existsSync(file)) return;
    let content = fs.readFileSync(file, 'utf8');
    
    let offcanvasStart = content.indexOf('<div class="offcanvas-body');
    let offcanvasEnd = content.indexOf('</ul>', offcanvasStart);
    if(offcanvasStart !== -1 && offcanvasEnd !== -1) {
        let offcanvasContent = content.substring(offcanvasStart, offcanvasEnd);
        
        // remove existing active classes
        offcanvasContent = offcanvasContent.replace(/class="nav-link active"/g, 'class="nav-link"');
        
        // add active class to the correct file
        let regex = new RegExp(`class="nav-link" href="${file}"`, 'g');
        offcanvasContent = offcanvasContent.replace(regex, `class="nav-link active" href="${file}"`);
        
        content = content.substring(0, offcanvasStart) + offcanvasContent + content.substring(offcanvasEnd);
        fs.writeFileSync(file, content, 'utf8');
        console.log('Fixed ' + file);
    }
});

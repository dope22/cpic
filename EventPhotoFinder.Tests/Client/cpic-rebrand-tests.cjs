const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../../EventPhotoFinder');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const theme = read('wwwroot/css/cpic-theme.css');
for (const [token, value] of Object.entries({
    green:'#20C879','green-hover':'#19B069',black:'#101713',white:'#FFFFFF',
    surface:'#F6F8F7',gray:'#A6B2AA',border:'#E1E6E3'
})) assert.match(theme, new RegExp('--cpic-'+token+'\\s*:\\s*'+value,'i'));
for (const file of ['gioi-thieu','album-chia-se','tho-anh','admin','tai-khoan','chat','cpic-theme']) {
    const css = read('wwwroot/css/'+file+'.css');
    assert.doesNotMatch(css, /(?:linear|radial)-gradient\(|backdrop-filter\s*:\s*blur|CormorantGaramond/i);
}
for (const file of ['Views/Shared/_Layout.cshtml','Views/Shared/_LayoutGioiThieu.cshtml','Views/Shared/_LayoutTaiKhoan.cshtml','Areas/Photographer/Views/Shared/_LayoutThoAnh.cshtml','Areas/Admin/Views/Shared/_LayoutAdmin.cshtml','Views/AlbumChiaSe/Index.cshtml']) {
    const text = read(file);
    assert.match(text,/cpic-fonts\.css/);
    assert.match(text,/cpic-theme\.css/);
    assert.match(text,/images\/cpic\/logo-(?:primary|dark)\.svg/);
    assert.doesNotMatch(text,/CDShot|CDSHOT|cdshot-logo/);
    for (const m of text.matchAll(/(?:href|src)="~\/([^"@]+)"/g)) {
        if (!m[1].endsWith('.styles.css')) assert.ok(fs.existsSync(path.join(root,'wwwroot',m[1])), m[1]);
    }
}
const home = read('Views/Home/Index.cshtml');
assert.ok(home.indexOf('data-album-entry') < home.indexOf('_HomeServicePlans'));
for (const hook of ['data-album-entry','data-focus-album','id="album-link"','id="album-help"','id="album-error"','id="mo-album"']) assert.ok(home.includes(hook), hook);
const album = read('Views/AlbumChiaSe/Index.cshtml');
for (const hook of ['data-selfie-form','data-selfie-feedback','data-match-select','data-download-selected','data-selected-count','data-shared-progress-url','id="download-selected"','id="photo-viewer"']) assert.ok(album.includes(hook), hook);
assert.match(read('Views/Shared/_SelfieCamera.cshtml'),/class="cpic-viewfinder"/);
const mobile = read('wwwroot/css/album-chia-se.css');
assert.match(mobile, /#download-selected\s*\{[^}]*position:\s*fixed/);
assert.match(mobile, /#download-selected button\s*\{[^}]*min-height:\s*44px/);
assert.match(mobile, /grid-template-columns:\s*repeat\(2,minmax\(0,1fr\)\)/);
console.log('PASS: Cpic tokens, brand resources, public hooks, flat surfaces and mobile CSS contract.');

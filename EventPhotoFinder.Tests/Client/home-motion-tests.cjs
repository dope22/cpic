const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.resolve(__dirname, '../../EventPhotoFinder/wwwroot/js/home-motion.js'), 'utf8');

function boot(home = true) {
    const page = { dataset: {} };
    const window = {
        Lenis: class { constructor() { throw new Error('Native scrolling must not initialize Lenis'); } },
        gsap: { set() { throw new Error('Do not hide content'); }, to() { throw new Error('No parallax'); } }
    };
    vm.runInNewContext(source, {window, document: {querySelector: () => home ? page : null}});
    return {window, page};
}
const app = boot();
assert.equal(app.page.dataset.homeScroll, 'native');
assert.equal(app.page.dataset.scrollLerp, '');
assert.equal(app.window.CDShotHomeMotion.animationsEnabled, false);
let scroll, focus;
app.window.CDShotHomeMotion.scrollTo({scrollIntoView(options) { scroll = options; }}, {focus(options) { focus = options; }});
assert.equal(scroll.block, 'start');
assert.equal(scroll.behavior, 'auto');
assert.equal(focus.preventScroll, true);
assert.doesNotThrow(() => app.window.CDShotHomeMotion.pause());
assert.doesNotThrow(() => app.window.CDShotHomeMotion.resume());
assert.doesNotThrow(() => app.window.CDShotHomeMotion.scrollTo({scrollIntoView(){}}));
assert.equal(boot(false).window.CDShotHomeMotion, undefined);
console.log('Motion checks passed: native scrolling, no animation dependencies, focus and menu compatibility.');

(() => {
    'use strict';
    const page = document.querySelector('.cd-home');
    if (!page) return;
    page.dataset.homeScroll = 'native';
    page.dataset.scrollLerp = '';
    function scrollTo(target, focusTarget) {
        target.scrollIntoView({ block: 'start', behavior: 'auto' });
        focusTarget?.focus({ preventScroll: true });
    }
    // Compatibility API used by the album entry and mobile navigation.
    window.CDShotHomeMotion = {
        animationsEnabled: false,
        scrollTo,
        pause() {},
        resume() {}
    };
})();

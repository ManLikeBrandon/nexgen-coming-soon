/**
 * Fades page content in as it scrolls into view.
 *
 * Works on every page without extra markup: it walks each section's content,
 * reveals headings, text and panels one by one, and staggers the items in
 * card grids. The top banners, header and footer are left alone.
 * Skipped entirely for visitors who ask for reduced motion, and the page
 * shows normally if the script never runs.
 */
(function () {
    if (!('IntersectionObserver' in window)) {
        return;
    }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    // Wrappers we look inside rather than revealing as a single block.
    var DESCEND = '.two-col, .two-col > div, .legal-layout, .legal-body, .section-center-wrap';
    // Groups whose items appear one after another.
    var STAGGER = '.cards-grid, .program-cards-grid, .team-grid, .faq-list, .stats-inner, .values-list, .monthly-options';
    var STAGGER_STEP = 90;
    var STAGGER_MAX = 5;

    var items = [];

    function add(el, delay) {
        el.classList.add('reveal');
        if (delay) {
            el.style.transitionDelay = delay + 'ms';
        }
        items.push(el);
    }

    function collect(parent) {
        Array.prototype.forEach.call(parent.children, function (el) {
            if (el.matches('script, style, template')) {
                return;
            }
            if (el.matches(DESCEND)) {
                collect(el);
                return;
            }
            if (el.matches(STAGGER)) {
                Array.prototype.forEach.call(el.children, function (child, index) {
                    add(child, Math.min(index, STAGGER_MAX) * STAGGER_STEP);
                });
                return;
            }
            add(el, 0);
        });
    }

    document.querySelectorAll('.section .section-inner, .stats-band, .cta-section').forEach(collect);

    // Once shown, drop the reveal styles so hover effects on cards work as before.
    function settle(el) {
        var delay = parseInt(el.style.transitionDelay, 10) || 0;
        window.setTimeout(function () {
            el.classList.remove('reveal', 'is-visible');
            el.style.transitionDelay = '';
        }, delay + 750);
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
                settle(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) {
        observer.observe(el);
    });
})();

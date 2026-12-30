(function () {
    'use strict';
    const config = window.volDigiConfig || {};
    const headerSelector = '.wp-block-getwid-accordion__header-wrapper';
    const panelSelector = '.wp-block-getwid-accordion__content-wrapper';
    const focusable = 'a[href], area[href], button, input, select, textarea, iframe, [tabindex], [contenteditable="true"], summary, audio[controls], video[controls]';
    const previousTabIndex = new WeakMap();
    const fallbackPanels = new WeakMap();
    let queued = false;

    function setAttr(el, name, value) {
        value = String(value);
        if (el.getAttribute(name) !== value) el.setAttribute(name, value);
    }
    function removeAttr(el, name) {
        if (el.hasAttribute(name)) el.removeAttribute(name);
    }
    function text(el) {
        return (el.textContent || '').replace(/\s+/g, ' ').trim();
    }
    function hasName(el) {
        if ((el.getAttribute('aria-label') || '').trim() || (el.getAttribute('title') || '').trim()) return true;
        const refs = (el.getAttribute('aria-labelledby') || '').trim().split(/\s+/).filter(Boolean);
        if (refs.some(id => { const label = document.getElementById(id); return label && text(label); })) return true;
        if (text(el)) return true;
        return Array.from(el.querySelectorAll('img[alt], svg title, [aria-label]')).some(child =>
            (child.getAttribute('alt') || child.getAttribute('aria-label') || text(child)).trim());
    }

    function fixMaps() {
        document.querySelectorAll('iframe[src]').forEach(frame => {
            try {
                const url = new URL(frame.getAttribute('src'), location.href);
                if (url.hostname === 'xgis.maaamet.ee' && url.pathname === '/xgis2/page/link/bU4XBTgk' && !hasName(frame)) {
                    setAttr(frame, 'title', 'Viljandimaa Omavalitsuste Liidu asukoht kaardil');
                }
            } catch (_) { /* ignore invalid URLs */ }
        });
    }

    function fixLinks() {
        document.querySelectorAll('main a[href], article a[href], [role="main"] a[href]').forEach(link => {
            try {
                const url = new URL(link.getAttribute('href'), location.href);
                let label = '';
                if (url.hostname === 'haridusportaal.edu.ee' && url.pathname.replace(/\/$/, '') === '/kool/kaart' && url.searchParams.get('location') === 'Viljandi maakond') {
                    label = 'Viljandimaa haridusasutused kaardil';
                } else if (/^(www\.)?vol\.ee$/.test(url.hostname) && url.pathname.replace(/\/$/, '') === '/opilasesinduste-rolli-koolidemokraatias') {
                    label = '�pilasesinduste roll koolidemokraatias';
                }
                if (label && !hasName(link)) setAttr(link, 'aria-label', label);
            } catch (_) { /* ignore invalid URLs */ }
        });
    }

    function setPanelClosed(panel, closed, header) {
        if (closed && panel.contains(document.activeElement)) {
            header.focus({ preventScroll: true });
        }
        if ('inert' in panel) {
            if (panel.inert !== closed) panel.inert = closed;
        } else {
            // Older browsers: restore each original tabindex when the panel reopens.
            let saved = fallbackPanels.get(panel);
            if (!saved) { saved = new Set(); fallbackPanels.set(panel, saved); }
            if (closed) {
                panel.querySelectorAll(focusable).forEach(el => {
                    if (!saved.has(el)) {
                        previousTabIndex.set(el, el.getAttribute('tabindex'));
                        saved.add(el);
                    }
                    setAttr(el, 'tabindex', '-1');
                });
            } else {
                saved.forEach(el => {
                    const old = previousTabIndex.get(el);
                    if (old === null || old === undefined) removeAttr(el, 'tabindex');
                    else setAttr(el, 'tabindex', old);
                    previousTabIndex.delete(el);
                });
                saved.clear();
            }
        }
    }

    function toggleAnchor(el, panel) {
        if (el.tagName !== 'A') return false;
        const href = (el.getAttribute('href') || '').trim();
        return !href || href === '#' || href === '#' + panel.id ||
            (href.startsWith('#') && el.classList.contains('wp-block-getwid-accordion__header'));
    }

    function fixAccordions() {
        document.querySelectorAll(headerSelector).forEach(header => {
            // Only patch initialized Getwid/jQuery UI widgets. Leave other variants untouched.
            if (!header.classList.contains('ui-accordion-header') || !header.hasAttribute('aria-expanded')) return;
            const panel = document.getElementById(header.getAttribute('aria-controls') || '');
            if (!panel || !panel.matches(panelSelector) || panel.parentElement !== header.parentElement) return;
            const closed = header.getAttribute('aria-expanded') === 'false';
            setPanelClosed(panel, closed, header);
            const children = Array.from(header.querySelectorAll(focusable));
            // Do not turn a genuinely navigational link or another real control into decoration.
            if (children.some(el => !toggleAnchor(el, panel))) return;
            if (!hasName(header)) return;
            children.forEach(el => {
                // This is an internal toggle placeholder, not a navigational link.
                // A negative tabindex alone still leaves an interactive nested link
                // (axe nested-interactive). Remove its link and focus semantics.
                // Keep the original element, classes, content and event listeners;
                // click bubbles to the jQuery UI header, which handles Enter/Space.
                removeAttr(el, 'href');
                removeAttr(el, 'tabindex');
                if (['button', 'link', 'tab'].includes(el.getAttribute('role'))) {
                    removeAttr(el, 'role');
                }
            });
            setAttr(header, 'role', 'button');
            setAttr(header, 'tabindex', '0');
            removeAttr(header, 'aria-selected');
            const group = header.parentElement;
            if (group.getAttribute('role') === 'tablist') {
                removeAttr(group, 'role');
                removeAttr(group, 'aria-multiselectable');
            }
            // A plain panel is enough; avoid proliferating region landmarks.
            if (panel.getAttribute('role') === 'tabpanel') removeAttr(panel, 'role');
            removeAttr(panel, 'aria-labelledby');
            setAttr(panel, 'aria-hidden', closed ? 'true' : 'false');
        });
    }

    function validSkipLink(link) {
        const hash = (link.getAttribute('href') || '').trim();
        if (!hash.startsWith('#') || hash.length < 2) return false;
        try { return !!document.getElementById(decodeURIComponent(hash.slice(1))); }
        catch (_) { return false; }
    }

    function fixSkip() {
        if (!document.body || document.querySelector('.vol-digi-skip-link')) return;
        if (Array.from(document.querySelectorAll('a.skip-link, a.skip-to-content, a.skip-to-main, a[href="#main"], a[href="#main-content"], a[href="#content"]')).some(validSkipLink)) return;
        const main = document.querySelector('main, [role="main"]');
        if (!main) return;
        if (!main.id || document.getElementById(main.id) !== main) {
            let id = 'vol-digi-main';
            let i = 1;
            while (document.getElementById(id)) id = 'vol-digi-main-' + i++;
            main.id = id;
        }
        const link = document.createElement('a');
        link.className = 'vol-digi-skip-link';
        link.href = '#' + encodeURIComponent(main.id);
        link.textContent = 'Liigu p�hisisu juurde';
        link.addEventListener('click', () => {
            if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
            main.focus({ preventScroll: true });
        });
        document.body.insertBefore(link, document.body.firstChild);
    }

    function run() {
        queued = false;
        if (config.iframe) fixMaps();
        if (config.links) fixLinks();
        if (config.accordion) fixAccordions();
        if (config.skip) fixSkip();
    }
    function schedule() {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(run);
    }
    function boot() {
        run();
        if (window.MutationObserver && document.body) {
            const observer = new MutationObserver(records => {
                if (records.some(record => record.type === 'childList' ||
                    (record.target.matches && record.target.matches(headerSelector + ', ' + panelSelector + ', ' + headerSelector + ' a, iframe, main a, article a, [role="main"] a')))) schedule();
            });
            observer.observe(document.body, {subtree: true, childList: true, attributes: true,
                attributeFilter: ['class', 'role', 'aria-expanded', 'aria-selected', 'aria-hidden', 'aria-label', 'aria-labelledby', 'aria-controls', 'tabindex', 'title', 'src', 'href']});
        }
        window.addEventListener('load', schedule, {once: true});
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {once: true});
    else boot();
})();

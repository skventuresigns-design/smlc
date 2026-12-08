/* ==========================================================================
   File: smlc-new-tab.js
   Opens links that leave this site in a new tab. Links to our own pages
   (the town menu, Business Directory, gallery, and so on) stay in the same
   tab, so navigating the site no longer spawns windows.
   In-page jumps (#...), email and phone links are left alone.
   ========================================================================== */
document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (/^\s*(#|javascript:|mailto:|tel:|sms:|data:)/i.test(href)) return;

    var absolute;
    try { absolute = new URL(a.href, location.href); } catch (err) { return; }
    if (absolute.host === location.host) return;   // our own page: stay in this tab

    a.target = '_blank';
    a.relList.add('noopener');
    a.relList.add('noreferrer');
}, true);

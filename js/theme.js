// Apply the preferred palette before the first stylesheet loads.
(() => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    let preference = 'system';
    try {
        const saved = localStorage.getItem('khamsat-theme');
        if (['light', 'dark'].includes(saved)) preference = saved;
    } catch { /* Storage may be unavailable in private browsing. */ }

    function applyTheme() {
        document.documentElement.dataset.theme = preference === 'system'
            ? (system.matches ? 'dark' : 'light') : preference;
    }
    applyTheme();
    system.addEventListener('change', applyTheme);

    document.addEventListener('DOMContentLoaded', () => {
        const select = document.querySelector('#theme');
        select.value = preference;
        select.addEventListener('change', () => {
            preference = select.value;
            applyTheme();
            try { localStorage.setItem('khamsat-theme', preference); }
            catch { /* The selection still works for this visit. */ }
        });
    });
})();

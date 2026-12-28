if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
    document.querySelectorAll('main .col, .button, .detail-grid li, .fives-community .col, footer .row')
        .forEach(element => observer.observe(element));
}

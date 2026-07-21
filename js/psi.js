(() => {
    const logoPath = '/plugins/meuplugin/img/LogoPsi.jpg';
    const selectors = {
        imageLogo: '.navbar-brand-image, .navbar-brand img, .login-logo img, .sidebar-brand img',
        spanLogo: '.glpi-logo',
        cards: '.card, .table-card, .tab_cadre_fixe, .tab_cadre_postonly, .ticket-timeline .timeline-item, .main-content-card',
        interactiveRows: '.table tbody tr, .tab_cadre_fixe tr',
    };

    const applyBodyClass = () => {
        document.body.classList.add('psi-modern-ui');
    };

    const replaceImageLogos = () => {
        document.querySelectorAll(selectors.imageLogo).forEach((logo) => {
            if (!(logo instanceof HTMLImageElement)) {
                return;
            }

            logo.src = logoPath;
            logo.srcset = logoPath;
            logo.alt = 'PSI Energy';
            logo.style.height = 'auto';
            logo.style.maxHeight = '52px';
            logo.style.width = 'auto';
            logo.style.objectFit = 'contain';
            logo.style.filter = 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.20))';
        });
    };

    const replaceSpanLogos = () => {
        document.querySelectorAll(selectors.spanLogo).forEach((logo) => {
            if (!(logo instanceof HTMLElement)) {
                return;
            }

            logo.setAttribute('aria-label', 'PSI Energy');
            logo.style.backgroundImage = `url('${logoPath}')`;
            logo.style.backgroundRepeat = 'no-repeat';
            logo.style.backgroundPosition = 'center';
            logo.style.backgroundSize = 'contain';
            logo.style.color = 'transparent';
        });
    };

    const revealCards = () => {
        document.querySelectorAll(selectors.cards).forEach((card, index) => {
            if (card.classList.contains('psi-reveal')) {
                return;
            }

            card.classList.add('psi-reveal');
            card.style.animationDelay = `${Math.min(index * 35, 280)}ms`;
        });
    };

    const enhanceTables = () => {
        document.querySelectorAll(selectors.interactiveRows).forEach((row) => {
            if (!(row instanceof HTMLElement) || row.dataset.psiHoverReady === 'true') {
                return;
            }

            row.addEventListener('mouseenter', () => {
                row.style.transform = 'translateY(-1px)';
            });

            row.addEventListener('mouseleave', () => {
                row.style.transform = '';
            });

            row.dataset.psiHoverReady = 'true';
        });
    };

    const refreshBranding = () => {
        applyBodyClass();
        replaceImageLogos();
        replaceSpanLogos();
        revealCards();
        enhanceTables();
    };

    const init = () => {
        refreshBranding();

        const observer = new MutationObserver(() => {
            refreshBranding();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();

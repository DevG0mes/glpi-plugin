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

    const enhanceDashboardWidgets = () => {
        document.querySelectorAll('.dashboard').forEach((dashboard) => {
            dashboard.classList.add('psi-dashboard');
        });

        document.querySelectorAll('.dashboard .grid-stack-item').forEach((item) => {
            if (!(item instanceof HTMLElement)) {
                return;
            }

            const widget = item.querySelector('[data-testid="dashboard-widget"]');

            item.classList.remove(
                'psi-widget-shell',
                'psi-widget-kpi',
                'psi-widget-chart',
                'psi-widget-summary',
                'psi-widget-list'
            );

            if (!(widget instanceof HTMLElement)) {
                return;
            }

            item.classList.add('psi-widget-shell');

            if (widget.classList.contains('big-number')) {
                item.classList.add('psi-widget-kpi');
            } else if (widget.classList.contains('g-chart')) {
                item.classList.add('psi-widget-chart');
            } else if (widget.classList.contains('summary-numbers')) {
                item.classList.add('psi-widget-summary');
            } else if (widget.classList.contains('multiple-numbers')) {
                item.classList.add('psi-widget-list');
            }
        });
    };

    const enhanceAssetExperience = () => {
        document.querySelectorAll('[data-testid="search-page"], .search_page').forEach((page) => {
            if (page instanceof HTMLElement) {
                page.classList.add('psi-search-page');
            }
        });

        document.querySelectorAll('#tabspanel, #tabsbody, #tabcontent').forEach((section) => {
            if (section instanceof HTMLElement) {
                section.classList.add('psi-form-shell');
            }
        });

        document.querySelectorAll('form').forEach((form) => {
            if (!(form instanceof HTMLFormElement)) {
                return;
            }

            const hasAssetControls = form.querySelector(
                '.form-control, .form-select, .select2-container, textarea, table.tab_cadre_fixe, table.tab_cadre_fixehov'
            );

            if (!hasAssetControls) {
                return;
            }

            form.classList.add('psi-form-layout');

            if (form.querySelector('.tabsbody, #tabsbody, #tabspanel, .nav-tabs')) {
                form.classList.add('psi-form-with-tabs');
            }
        });

        document.querySelectorAll('.search-form-container, .search-form.card, [data-glpi-search-form]').forEach((element) => {
            if (element instanceof HTMLElement) {
                element.classList.add('psi-search-panel');
            }
        });
    };

    const refreshBranding = () => {
        applyBodyClass();
        replaceImageLogos();
        replaceSpanLogos();
        revealCards();
        enhanceTables();
        enhanceDashboardWidgets();
        enhanceAssetExperience();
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

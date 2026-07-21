(() => {
    const logoPath = '/plugins/meuplugin/img/LogoPsi.jpg';
    let observer;
    let refreshScheduled = false;
    const selectors = {
        imageLogo: '.navbar-brand-image, .navbar-brand img, .login-logo img, .sidebar-brand img',
        spanLogo: '.glpi-logo',
        cards: '.card, .table-card, .tab_cadre_fixe, .tab_cadre_postonly, .ticket-timeline .timeline-item, .main-content-card',
        interactiveRows: '.table tbody tr, .tab_cadre_fixe tr',
    };

    const applyBodyClass = () => {
        document.body.classList.add('psi-modern-ui');
    };

    const applyRouteClasses = () => {
        const pathname = window.location.pathname.toLowerCase();
        const routeClasses = [
            'psi-route-dashboard',
            'psi-route-assets',
            'psi-route-setup',
            'psi-route-marketplace',
            'psi-route-form',
            'psi-route-central',
        ];

        document.body.classList.remove(...routeClasses);

        if (pathname.includes('/front/central.php')) {
            document.body.classList.add('psi-route-central', 'psi-route-dashboard');
        }

        if (
            pathname.includes('/front/computer') ||
            pathname.includes('/front/monitor') ||
            pathname.includes('/front/printer') ||
            pathname.includes('/front/networkequipment') ||
            pathname.includes('/front/software') ||
            pathname.includes('/front/phone') ||
            pathname.includes('/front/rack') ||
            pathname.includes('/front/enclosure') ||
            pathname.includes('/front/pdu') ||
            pathname.includes('/front/allassets') ||
            pathname.includes('/front/dashboard_assets.php')
        ) {
            document.body.classList.add('psi-route-assets');
        }

        if (
            pathname.includes('/front/config') ||
            pathname.includes('/front/setup') ||
            pathname.includes('/front/plugin') ||
            pathname.includes('/front/marketplace') ||
            pathname.includes('/front/preference')
        ) {
            document.body.classList.add('psi-route-setup');
        }

        if (pathname.includes('/front/marketplace.php')) {
            document.body.classList.add('psi-route-marketplace');
        }

        if (
            pathname.includes('.form.php') ||
            pathname.includes('/front/computer.php?id=') ||
            pathname.includes('/front/monitor.php?id=') ||
            pathname.includes('/front/printer.php?id=') ||
            pathname.includes('/front/networkequipment.php?id=')
        ) {
            document.body.classList.add('psi-route-form');
        }
    };

    const replaceImageLogos = () => {
        document.querySelectorAll(selectors.imageLogo).forEach((logo) => {
            if (!(logo instanceof HTMLImageElement)) {
                return;
            }

            if (logo.dataset.psiLogoReady === 'true') {
                return;
            }

            if (logo.getAttribute('src') !== logoPath) {
                logo.src = logoPath;
                logo.srcset = logoPath;
            }

            logo.alt = 'PSI Energy';
            logo.style.height = 'auto';
            logo.style.maxHeight = '52px';
            logo.style.width = 'auto';
            logo.style.objectFit = 'contain';
            logo.style.filter = 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.20))';
            logo.dataset.psiLogoReady = 'true';
        });
    };

    const replaceSpanLogos = () => {
        document.querySelectorAll(selectors.spanLogo).forEach((logo) => {
            if (!(logo instanceof HTMLElement)) {
                return;
            }

             if (logo.dataset.psiLogoReady === 'true') {
                return;
            }

            logo.setAttribute('aria-label', 'PSI Energy');
            logo.style.backgroundImage = `url('${logoPath}')`;
            logo.style.backgroundRepeat = 'no-repeat';
            logo.style.backgroundPosition = 'center';
            logo.style.backgroundSize = 'contain';
            logo.style.color = 'transparent';
            logo.dataset.psiLogoReady = 'true';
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

    const extractWidgetMetric = (widget) => {
        if (!(widget instanceof HTMLElement)) {
            return null;
        }

        const valueElement = widget.querySelector('.formatted-number, .content');
        const labelElement = widget.querySelector('.label, .main-label');

        const value = valueElement?.textContent?.trim();
        const label = labelElement?.textContent?.trim();

        if (!value || !label) {
            return null;
        }

        const icon = widget.querySelector('.main-icon');

        return {
            value,
            label,
            iconClass: icon?.className ?? '',
        };
    };

    const enhanceDashboardOverview = () => {
        document.querySelectorAll('.dashboard.psi-dashboard').forEach((dashboard) => {
            if (!(dashboard instanceof HTMLElement)) {
                return;
            }

            const metrics = Array.from(dashboard.querySelectorAll('.psi-widget-kpi [data-testid="dashboard-widget"], .psi-widget-kpi .big-number'))
                .map((widget) => extractWidgetMetric(widget))
                .filter((metric) => metric !== null)
                .slice(0, 4);

            let overview = dashboard.querySelector('.psi-dashboard-overview');

            if (metrics.length === 0) {
                overview?.remove();
                return;
            }

            if (!(overview instanceof HTMLElement)) {
                overview = document.createElement('section');
                overview.className = 'psi-dashboard-overview';
                dashboard.prepend(overview);
            }

            const markup = `
                <div class="psi-dashboard-overview__intro">
                    <span class="psi-dashboard-overview__eyebrow">Painel executivo</span>
                    <h2 class="psi-dashboard-overview__title">Visao consolidada do ambiente</h2>
                    <p class="psi-dashboard-overview__copy">Leitura rapida dos principais indicadores para operacao, suporte e ativos.</p>
                </div>
                <div class="psi-dashboard-overview__metrics">
                    ${metrics
                        .map(
                            (metric) => `
                                <article class="psi-overview-metric">
                                    <div class="psi-overview-metric__value">${metric.value}</div>
                                    <div class="psi-overview-metric__label">${metric.label}</div>
                                </article>
                            `
                        )
                        .join('')}
                </div>
            `;

            if (overview.dataset.psiSignature === markup) {
                return;
            }

            overview.innerHTML = markup;
            overview.dataset.psiSignature = markup;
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

            const width = Number.parseInt(item.getAttribute('gs-w') ?? '0', 10);
            const height = Number.parseInt(item.getAttribute('gs-h') ?? '0', 10);
            const widget = item.querySelector('[data-testid="dashboard-widget"]');

            item.classList.remove(
                'psi-widget-shell',
                'psi-widget-kpi',
                'psi-widget-chart',
                'psi-widget-summary',
                'psi-widget-list',
                'psi-widget-compact',
                'psi-widget-wide',
                'psi-widget-tall'
            );

            if (!(widget instanceof HTMLElement)) {
                return;
            }

            item.classList.add('psi-widget-shell');

            if (width > 0 && width <= 4) {
                item.classList.add('psi-widget-compact');
            }

            if (width >= 8) {
                item.classList.add('psi-widget-wide');
            }

            if (height >= 5) {
                item.classList.add('psi-widget-tall');
            }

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

        document.querySelectorAll('.dashboard .grid-stack-item .controls').forEach((controls) => {
            if (!(controls instanceof HTMLElement)) {
                return;
            }

            controls.querySelectorAll('i, button, a').forEach((control) => {
                if (!(control instanceof HTMLElement)) {
                    return;
                }

                const marker = [
                    control.className,
                    control.getAttribute('title') ?? '',
                    control.getAttribute('aria-label') ?? '',
                    control.textContent ?? '',
                ].join(' ').toLowerCase();

                const isRemoveControl =
                    marker.includes('delete') ||
                    marker.includes('remove') ||
                    marker.includes('close') ||
                    marker.includes('trash') ||
                    marker.includes('times') ||
                    marker.includes(' excluir') ||
                    marker.includes('excluir ') ||
                    marker.endsWith('excluir') ||
                    marker.includes('remover') ||
                    /\bti-x\b/.test(marker) ||
                    /\bfa-xmark\b/.test(marker) ||
                    /\bfa-times\b/.test(marker);

                control.classList.toggle('psi-widget-remove-control', isRemoveControl);
            });
        });

        enhanceDashboardOverview();
    };

    const enhanceAssetExperience = () => {
        document.querySelectorAll('[data-testid="search-page"], .search_page').forEach((page) => {
            if (page instanceof HTMLElement) {
                page.classList.add('psi-search-page');
            }
        });

        document.querySelectorAll('.psi-search-page .table-card, .psi-search-page .tab_cadre_fixe, .psi-search-page .tab_cadre_fixehov').forEach((shell) => {
            if (shell instanceof HTMLElement) {
                shell.classList.add('psi-asset-shell');
            }
        });

        document.querySelectorAll('.psi-search-page table').forEach((table) => {
            if (!(table instanceof HTMLTableElement)) {
                return;
            }

            const headers = Array.from(table.querySelectorAll('thead th, tr th')).map((header) => header.textContent?.trim() ?? '');

            table.querySelectorAll('tbody tr').forEach((row) => {
                if (!(row instanceof HTMLTableRowElement)) {
                    return;
                }

                row.classList.add('psi-asset-row');

                Array.from(row.cells).forEach((cell, index) => {
                    const headerText = headers[index] || `Campo ${index + 1}`;

                    cell.dataset.label = headerText;
                    cell.classList.add('psi-asset-cell');

                    if (index === 1 || cell.querySelector('a[href*=".php?id="]')) {
                        cell.classList.add('psi-asset-primary');
                    }

                    if (/status/i.test(headerText)) {
                        cell.classList.add('psi-asset-status');
                    }

                    if (/localiza|entidade|fabricante|modelo|tipo/i.test(headerText)) {
                        cell.classList.add('psi-asset-meta');
                    }
                });
            });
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

        document.querySelectorAll('.psi-form-layout table.tab_cadre_fixe tr, .psi-form-layout table.tab_cadre_fixehov tr').forEach((row) => {
            if (!(row instanceof HTMLTableRowElement)) {
                return;
            }

            row.classList.add('psi-form-row');

            const firstCell = row.cells[0];
            const secondCell = row.cells[1];

            if (firstCell instanceof HTMLElement) {
                const labelText = firstCell.textContent?.trim() ?? '';
                if (labelText.includes('*')) {
                    firstCell.classList.add('psi-required-field');
                }
            }

            if (secondCell instanceof HTMLElement && secondCell.querySelector('input[type="submit"], button[type="submit"], .btn-primary')) {
                row.classList.add('psi-form-actions-row');
            }
        });

        document.querySelectorAll('.search-form-container, .search-form.card, [data-glpi-search-form]').forEach((element) => {
            if (element instanceof HTMLElement) {
                element.classList.add('psi-search-panel');
            }
        });
    };

    const enhancePageChrome = () => {
        document.querySelectorAll('.page-header, .main-header, .search-header, .card-header').forEach((header) => {
            if (!(header instanceof HTMLElement)) {
                return;
            }

            if (header.classList.contains('search-header')) {
                header.classList.add('psi-toolbar');
            }

            if (header.closest('.page-header')) {
                header.classList.add('psi-page-hero');
            }
        });

        document.querySelectorAll('.breadcrumb, .breadcrumb-alternate').forEach((breadcrumb) => {
            if (breadcrumb instanceof HTMLElement) {
                breadcrumb.classList.add('psi-breadcrumbs');
            }
        });

        document.querySelectorAll('.toolbar, .header-toolbar, .btn-toolbar').forEach((toolbar) => {
            if (toolbar instanceof HTMLElement) {
                toolbar.classList.add('psi-toolbar-shell');
            }
        });

        document.querySelectorAll('.nav-tabs').forEach((tabs) => {
            if (tabs instanceof HTMLElement) {
                tabs.classList.add('psi-tabset');
            }
        });
    };

    const enhanceSidebar = () => {
        const menuRoot = document.querySelector('.sidebar #navbar-menu, .navbar-vertical #navbar-menu, .navbar-vertical .navbar-nav');
        if (!(menuRoot instanceof HTMLElement)) {
            return;
        }

        menuRoot.classList.add('psi-sidebar-nav');

        menuRoot.querySelectorAll(':scope > .nav-item, :scope > li').forEach((item, index) => {
            if (!(item instanceof HTMLElement)) {
                return;
            }

            item.classList.add('psi-sidebar-item');
            item.style.setProperty('--psi-sidebar-delay', `${Math.min(index * 35, 240)}ms`);

            const link = item.querySelector(':scope > .nav-link');
            if (link instanceof HTMLElement) {
                link.classList.add('psi-sidebar-link');
            }

            const dropdown = item.querySelector(':scope > .dropdown-menu, :scope > .nav-link + .dropdown-menu');
            if (dropdown instanceof HTMLElement) {
                dropdown.classList.add('psi-sidebar-panel');
            }
        });

        document.querySelectorAll('.sidebar .navbar-brand, .navbar-vertical .navbar-brand').forEach((brand) => {
            if (brand instanceof HTMLElement) {
                brand.classList.add('psi-sidebar-brand');
            }
        });

        document.querySelectorAll('.sidebar .navbar-toggler, .sidebar .mini-sidebar-toggle, .navbar-vertical .navbar-toggler').forEach((toggle) => {
            if (toggle instanceof HTMLElement) {
                toggle.classList.add('psi-sidebar-footer-toggle');
            }
        });
    };

    const refreshBranding = () => {
        applyBodyClass();
        applyRouteClasses();
        replaceImageLogos();
        replaceSpanLogos();
        revealCards();
        enhanceTables();
        enhanceDashboardWidgets();
        enhanceAssetExperience();
        enhancePageChrome();
        enhanceSidebar();
    };

    const runRefresh = () => {
        if (observer) {
            observer.disconnect();
        }

        try {
            refreshBranding();
        } finally {
            if (observer) {
                observer.observe(document.body, {
                    childList: true,
                    subtree: true,
                });
            }
        }
    };

    const scheduleRefresh = () => {
        if (refreshScheduled) {
            return;
        }

        refreshScheduled = true;

        window.requestAnimationFrame(() => {
            refreshScheduled = false;
            runRefresh();
        });
    };

    const init = () => {
        runRefresh();

        observer = new MutationObserver((mutations) => {
            const shouldRefresh = mutations.some((mutation) =>
                Array.from(mutation.addedNodes).some((node) => {
                    if (!(node instanceof HTMLElement)) {
                        return false;
                    }

                    return !node.closest('.psi-dashboard-overview');
                })
            );

            if (!shouldRefresh) {
                return;
            }

            scheduleRefresh();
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

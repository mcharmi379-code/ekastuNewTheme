import Plugin from 'src/plugin-system/plugin.class';

const STORAGE_KEY = 'ekastu-plp-view-mode';
const VIEW_GRID = 'grid';
const VIEW_LIST = 'list';

export default class PlpViewModePlugin extends Plugin {
    init() {
        this._registerEvents();
        this._observeActiveFilters();
        this._applyViewMode(this._getStoredViewMode());
    }

    _registerEvents() {
        this.el.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-plp-view]');
            if (btn) {
                const mode = btn.getAttribute('data-plp-view') === VIEW_LIST ? VIEW_LIST : VIEW_GRID;
                this._setStoredViewMode(mode);
                this._applyViewMode(mode);
                return;
            }

            const resetBtn = event.target.closest('.plp-empty-state .filter-reset-all');
            if (resetBtn) {
                this._triggerResetAll();
            }
        });

        document.addEventListener('click', (event) => {
            const sidebarReset = event.target.closest('[data-plp-reset-filters]');
            if (sidebarReset) {
                this._triggerResetAll();
            }
        });

        const wrapper = this.el.closest('[data-listing="true"]');
        if (wrapper) {
            const listingInstance = window.PluginManager.getPluginInstanceFromElement(wrapper, 'Listing');
            if (listingInstance && listingInstance.$emitter) {
                listingInstance.$emitter.subscribe('Listing/afterRenderResponse', () => {
                    this._applyViewMode(this._getStoredViewMode());
                    this._syncActiveFiltersBar();
                    window.PluginManager.initializePlugins();
                });
            }
        }
    }

    _observeActiveFilters() {
        const container = this.el.querySelector('.filter-panel-active-container');
        if (!container) {
            return;
        }

        this._syncActiveFiltersBar();

        const observer = new MutationObserver(() => {
            this._syncActiveFiltersBar();
        });
        observer.observe(container, { childList: true, subtree: true });
    }

    _syncActiveFiltersBar() {
        const bar = this.el.querySelector('[data-plp-active-filters]');
        const container = this.el.querySelector('.filter-panel-active-container');
        if (!bar || !container) {
            return;
        }

        const hasCategoryChip = Boolean(bar.querySelector('.filter-active-category'));
        const hasFilterChips = container.querySelectorAll('.filter-active').length > 0;
        bar.classList.toggle('is-empty', !hasCategoryChip && !hasFilterChips);

        const categoryClear = bar.querySelector('.plp-clear-all-category');
        const containerReset = container.querySelector('.filter-reset-all');
        if (categoryClear) {
            categoryClear.style.display = containerReset ? 'none' : '';
        }
    }

    _triggerResetAll() {
        const activeReset = document.querySelector('.filter-panel-active-container .filter-reset-all');
        if (activeReset) {
            activeReset.click();
            return;
        }

        const sidebarReset = document.querySelector('[data-plp-reset-filters]');
        const resetUrl = sidebarReset ? sidebarReset.getAttribute('data-reset-url') : null;
        window.location.href = resetUrl || window.location.pathname;
    }

    _getStoredViewMode() {
        try {
            const stored = window.sessionStorage.getItem(STORAGE_KEY);
            return stored === VIEW_LIST ? VIEW_LIST : VIEW_GRID;
        } catch {
            return VIEW_GRID;
        }
    }

    _setStoredViewMode(mode) {
        try {
            window.sessionStorage.setItem(STORAGE_KEY, mode);
        } catch {
            // Ignore storage errors in restricted browsing contexts
        }
    }

    _applyViewMode(mode) {
        const isList = mode === VIEW_LIST;
        this.el.classList.toggle('is-list-view', isList);

        const gridWrapper = this.el.querySelector('.js-listing-wrapper');
        if (gridWrapper) {
            gridWrapper.classList.toggle('plp-list-modern', isList);
            gridWrapper.classList.toggle('plp-grid-modern', !isList);
        }

        const buttons = this.el.querySelectorAll('[data-plp-view]');
        buttons.forEach((btn) => {
            const active = btn.getAttribute('data-plp-view') === mode;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }
}

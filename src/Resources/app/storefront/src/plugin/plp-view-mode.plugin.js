import Plugin from 'src/plugin-system/plugin.class';

const STORAGE_KEY = 'ekastu-plp-view-mode';
const VIEW_GRID = 'grid';
const VIEW_LIST = 'list';

export default class PlpViewModePlugin extends Plugin {
    init() {
        this._registerEvents();
        this._observeListingChanges();
        this._applyViewMode(this._getStoredViewMode());
        this._syncActiveFiltersBar();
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

        const listingInstance = window.PluginManager.getPluginInstanceFromElement(this.el, 'Listing');
        if (listingInstance && listingInstance.$emitter) {
            listingInstance.$emitter.subscribe('Listing/afterRenderResponse', () => {
                const newActiveContainer = this.el.querySelector('.filter-panel-active-container');
                if (newActiveContainer && typeof listingInstance._buildLabels === 'function') {
                    listingInstance.activeFilterContainer = newActiveContainer;
                    listingInstance._buildLabels();
                }

                this._applyViewMode(this._getStoredViewMode());
                this._syncActiveFiltersBar();
                window.PluginManager.initializePlugins();
            });
        }
    }

    _observeListingChanges() {
        const observer = new MutationObserver(() => {
            this._syncActiveFiltersBar();
            this._applyViewMode(this._getStoredViewMode());
        });
        observer.observe(this.el, { childList: true, subtree: true });
    }

    _syncActiveFiltersBar() {
        const bar = this.el.querySelector('[data-plp-active-filters]');
        const container = this.el.querySelector('.filter-panel-active-container');
        if (!bar || !container) {
            return;
        }

        const hasFilterChips = container.querySelectorAll('.filter-active').length > 0;
        bar.classList.toggle('is-empty', !hasFilterChips);

        const resetBox = document.querySelector('[data-plp-reset-box]');
        if (resetBox) {
            resetBox.classList.toggle('is-empty', !hasFilterChips);
        }
    }

    _triggerResetAll() {
        const activeReset = document.querySelector('.filter-panel-active-container .filter-reset-all');
        if (activeReset) {
            activeReset.click();
        }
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
        const listingEl = this.el.querySelector('.cms-element-product-listing');
        if (listingEl) {
            listingEl.classList.toggle('is-list-view', isList);
        }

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

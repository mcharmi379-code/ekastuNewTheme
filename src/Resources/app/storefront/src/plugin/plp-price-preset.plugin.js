import Plugin from 'src/plugin-system/plugin.class';

export default class PlpPricePresetPlugin extends Plugin {
    init() {
        this._rangeWrapper = this.el.closest('[data-filter-range="true"]');
        if (!this._rangeWrapper) {
            return;
        }

        this._minInput = this._rangeWrapper.querySelector('input[name="min-price"]');
        this._maxInput = this._rangeWrapper.querySelector('input[name="max-price"]');

        this.el.addEventListener('click', (event) => {
            const chip = event.target.closest('.price-chip');
            if (!chip) {
                return;
            }

            const minVal = chip.getAttribute('data-min') ?? '';
            const maxVal = chip.getAttribute('data-max') ?? '';

            if (this._minInput) {
                this._minInput.value = minVal;
            }
            if (this._maxInput) {
                this._maxInput.value = maxVal;
            }

            const targetInput = this._maxInput || this._minInput;
            if (targetInput) {
                targetInput.dispatchEvent(new Event('input', { bubbles: true }));
            }

            this._setActiveChip(chip);
        });

        if (this._minInput) {
            this._minInput.addEventListener('input', () => this._syncFromInputs());
        }
        if (this._maxInput) {
            this._maxInput.addEventListener('input', () => this._syncFromInputs());
        }

        const listingEl = document.querySelector('[data-listing="true"]');
        if (listingEl) {
            const listingInstance = window.PluginManager.getPluginInstanceFromElement(listingEl, 'Listing');
            if (listingInstance && listingInstance.$emitter) {
                listingInstance.$emitter.subscribe('Listing/afterRenderResponse', () => {
                    this._syncFromInputs();
                });
            }
        }
    }

    _syncFromInputs() {
        const curMin = this._minInput ? this._minInput.value : '';
        const curMax = this._maxInput ? this._maxInput.value : '';
        const chips = this.el.querySelectorAll('.price-chip');
        chips.forEach((btn) => {
            const match = (btn.getAttribute('data-min') ?? '') === curMin
                && (btn.getAttribute('data-max') ?? '') === curMax;
            btn.classList.toggle('is-active', match);
        });
    }

    _setActiveChip(activeBtn) {
        this.el.querySelectorAll('.price-chip').forEach((btn) => {
            btn.classList.toggle('is-active', btn === activeBtn);
        });
    }
}

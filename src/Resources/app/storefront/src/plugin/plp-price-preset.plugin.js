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
                this._minInput.dispatchEvent(new Event('change', { bubbles: true }));
            }
            if (this._maxInput) {
                this._maxInput.value = maxVal;
                this._maxInput.dispatchEvent(new Event('change', { bubbles: true }));
            }

            this.el.querySelectorAll('.price-chip').forEach((btn) => {
                btn.classList.toggle('is-active', btn === chip);
            });
        });
    }
}

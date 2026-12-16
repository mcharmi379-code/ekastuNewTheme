import Plugin from 'src/plugin-system/plugin.class';

export default class PlpQuantityStepperPlugin extends Plugin {
    init() {
        this._input = this.el.querySelector('.card-qty-input');
        if (!this._input) {
            return;
        }

        this.el.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-qty-action]');
            if (!btn) {
                return;
            }

            event.preventDefault();
            event.stopPropagation();

            const action = btn.getAttribute('data-qty-action');
            this._stepQuantity(action === 'increase' ? 1 : -1);
        });

        this._input.addEventListener('change', () => {
            this._clampValue(parseInt(this._input.value, 10));
        });
    }

    _stepQuantity(direction) {
        const step = parseInt(this._input.getAttribute('step') || '1', 10) || 1;
        const current = parseInt(this._input.value || '1', 10) || 1;
        this._clampValue(current + (direction * step));
    }

    _clampValue(nextValue) {
        const min = parseInt(this._input.getAttribute('min') || '1', 10) || 1;
        const maxAttr = this._input.getAttribute('max');
        const max = maxAttr ? parseInt(maxAttr, 10) : null;

        let value = Number.isNaN(nextValue) ? min : Math.max(min, nextValue);
        if (max !== null && !Number.isNaN(max)) {
            value = Math.min(max, value);
        }

        this._input.value = String(value);
    }
}

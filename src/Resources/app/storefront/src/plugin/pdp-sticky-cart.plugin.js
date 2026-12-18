import Plugin from 'src/plugin-system/plugin.class';

export default class PdpStickyCartPlugin extends Plugin {
    init() {
        this._quantityInput = null;
        this._buyButton = null;
        this._ctaObserver = null;
        this._visibilityObserver = null;

        this.el.addEventListener('click', (event) => this._onClick(event));

        this._productObserver = new MutationObserver(() => {
            this._syncFromProduct();
            this._observeBuyButton();
        });

        const buyWidget = document.querySelector('.product-detail-buy');
        if (buyWidget) {
            this._productObserver.observe(buyWidget, {
                childList: true,
                subtree: true,
                characterData: true,
                attributes: true,
            });
        }

        this._visibilityObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                this._setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
            });
        });

        this._syncFromProduct();
        this._observeBuyButton();
    }

    _onClick(event) {
        const stepButton = event.target.closest('[data-pdp-sticky-quantity-up], [data-pdp-sticky-quantity-down]');
        if (stepButton && this.el.contains(stepButton)) {
            event.preventDefault();
            const selector = stepButton.hasAttribute('data-pdp-sticky-quantity-up') ? '.js-btn-plus' : '.js-btn-minus';
            document.querySelector(`.product-detail-buy ${selector}`)?.click();
            this._syncFromProduct();
            return;
        }

        const buyNowButton = event.target.closest('[data-pdp-sticky-buy-now]');
        if (buyNowButton && this.el.contains(buyNowButton)) {
            event.preventDefault();
            this._submitToCheckout();
            return;
        }

        const submitButton = event.target.closest('[data-pdp-sticky-submit]');
        if (!submitButton || !this.el.contains(submitButton)) {
            return;
        }

        event.preventDefault();
        const form = document.querySelector('.product-detail-buy form[data-add-to-cart="true"]');
        const buyButton = form?.querySelector('.btn-buy[type="submit"]');

        if (!form || !buyButton || buyButton.disabled) {
            return;
        }

        if (typeof form.requestSubmit === 'function') {
            form.requestSubmit(buyButton);
        } else {
            buyButton.click();
        }
    }

    _submitToCheckout() {
        const form = document.querySelector('.product-detail-buy form[data-add-to-cart="true"]');
        const buyButton = form?.querySelector('.btn-buy[type="submit"]');
        if (!form || !buyButton || buyButton.disabled) return;

        const checkoutForm = form.cloneNode(true);
        checkoutForm.removeAttribute('data-add-to-cart');
        checkoutForm.removeAttribute('data-add-to-cart-options');
        checkoutForm.hidden = true;

        const originalControls = Array.from(form.elements);
        const checkoutControls = Array.from(checkoutForm.elements);
        originalControls.forEach((control, index) => {
            const checkoutControl = checkoutControls[index];
            if (!checkoutControl) return;

            if (control.type === 'checkbox' || control.type === 'radio') {
                checkoutControl.checked = control.checked;
            } else if (control.tagName === 'SELECT') {
                checkoutControl.value = control.value;
            } else if ('value' in control) {
                checkoutControl.value = control.value;
            }
        });

        const redirectInput = checkoutForm.querySelector('[name="redirectTo"]');
        if (redirectInput) redirectInput.value = 'frontend.checkout.confirm.page';

        const redirectParameters = checkoutForm.querySelector('[name="redirectParameters"]');
        if (redirectParameters) {
            redirectParameters.value = '{}';
            redirectParameters.disabled = false;
        }

        document.body.appendChild(checkoutForm);
        checkoutForm.submit();
    }

    _syncFromProduct() {
        const productRoot = document.querySelector('.product-detail-buy');
        if (!productRoot) {
            this._setVisible(false);
            return;
        }

        const name = document.querySelector('.product-detail-name')?.textContent.trim();
        const sku = productRoot.querySelector('.product-detail-ordernumber')?.textContent.trim();
        const price = productRoot.querySelector('.product-detail-price');
        const quantityInput = productRoot.querySelector('.js-quantity-selector');
        const buyButton = productRoot.querySelector('.btn-buy[type="submit"]');

        if (name) this.el.querySelector('[data-pdp-sticky-name]').textContent = name;
        if (sku) {
            const skuNode = this.el.querySelector('[data-pdp-sticky-sku]');
            if (skuNode) skuNode.textContent = sku;
        }
        if (price) this.el.querySelector('[data-pdp-sticky-price]').textContent = price.textContent.trim();

        if (quantityInput && quantityInput !== this._quantityInput) {
            this._quantityInput = quantityInput;
            quantityInput.addEventListener('input', () => this._syncQuantity());
            quantityInput.addEventListener('change', () => this._syncQuantity());
        }

        this._syncQuantity();
        const stickySubmit = this.el.querySelector('[data-pdp-sticky-submit]');
        if (stickySubmit) stickySubmit.disabled = !buyButton || buyButton.disabled;
        const buyNowButton = this.el.querySelector('[data-pdp-sticky-buy-now]');
        if (buyNowButton) buyNowButton.disabled = !buyButton || buyButton.disabled;
    }

    _syncQuantity() {
        if (!this._quantityInput) return;

        const value = this._quantityInput.value;
        const minimum = Number(this._quantityInput.min) || 1;
        const maximum = Number(this._quantityInput.max) || Number.POSITIVE_INFINITY;
        const output = this.el.querySelector('[data-pdp-sticky-quantity-value]');
        const down = this.el.querySelector('[data-pdp-sticky-quantity-down]');
        const up = this.el.querySelector('[data-pdp-sticky-quantity-up]');

        if (output) output.textContent = value;
        if (down) down.disabled = Number(value) <= minimum;
        if (up) up.disabled = Number(value) >= maximum;
    }

    _observeBuyButton() {
        const buyButton = document.querySelector('.product-detail-buy .btn-buy[type="submit"]');
        if (buyButton === this._buyButton) return;

        if (this._buyButton) this._visibilityObserver.unobserve(this._buyButton);
        this._buyButton = buyButton;

        if (buyButton) {
            this._visibilityObserver.observe(buyButton);
        } else {
            this._setVisible(false);
        }
    }

    _setVisible(visible) {
        this.el.classList.toggle('is-visible', visible);
        this.el.setAttribute('aria-hidden', visible ? 'false' : 'true');
    }
}

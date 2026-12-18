import Plugin from 'src/plugin-system/plugin.class';

export default class PdpGalleryVideoModalPlugin extends Plugin {
    init() {
        this._enableThumbnailControls();

        this._controlsObserver = new MutationObserver(() => this._enableThumbnailControls());
        this._controlsObserver.observe(this.el, {
            attributes: true,
            subtree: true,
            attributeFilter: ['disabled'],
        });

        this.el.addEventListener('click', (event) => {
            const thumbnailControl = event.target.closest(
                '.gallery-slider-thumbnails-controls-prev, .gallery-slider-thumbnails-controls-next',
            );

            if (thumbnailControl && this.el.contains(thumbnailControl)) {
                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();
                this._navigateGallery(thumbnailControl);
                return;
            }

            const trigger = event.target.closest('[data-pdp-gallery-video-trigger]');
            if (!trigger || !this.el.contains(trigger)) {
                return;
            }

            event.preventDefault();
            event.stopPropagation();

            const galleryElement = trigger.closest('.cms-element-image-gallery');
            const modalElement = galleryElement?.querySelector('[data-pdp-gallery-video-modal]');
            const video = modalElement?.querySelector('video');

            if (!modalElement || !video || !window.bootstrap?.Modal) {
                return;
            }

            const modal = window.bootstrap.Modal.getOrCreateInstance(modalElement);
            modalElement.addEventListener('shown.bs.modal', () => {
                video.play().catch(() => {});
            }, { once: true });
            modalElement.addEventListener('hidden.bs.modal', () => {
                video.pause();
                video.currentTime = 0;
            }, { once: true });
            modal.show();
        }, true);
    }

    _enableThumbnailControls() {
        this.el.querySelectorAll(
            '.gallery-slider-thumbnails-controls-prev, .gallery-slider-thumbnails-controls-next',
        ).forEach((button) => button.removeAttribute('disabled'));
    }

    _navigateGallery(control) {
        const gallerySlider = window.PluginManager.getPluginInstanceFromElement(this.el, 'GallerySlider');
        const imageCount = this.el.querySelectorAll('.gallery-slider-thumbnails-item').length;

        if (!gallerySlider?._slider || imageCount < 2) {
            return;
        }

        const currentIndex = gallerySlider.getCurrentSliderIndex();
        const direction = control.classList.contains('gallery-slider-thumbnails-controls-next') ? 1 : -1;
        const nextIndex = (currentIndex + direction + imageCount) % imageCount;

        gallerySlider._slider.goTo(nextIndex);
    }
}

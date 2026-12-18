import PlpViewModePlugin from './plugin/plp-view-mode.plugin';
import PlpQuantityStepperPlugin from './plugin/plp-quantity-stepper.plugin';
import PlpPricePresetPlugin from './plugin/plp-price-preset.plugin';
import PdpGalleryVideoModalPlugin from './plugin/pdp-gallery-video-modal.plugin';
import PdpStickyCartPlugin from './plugin/pdp-sticky-cart.plugin';

const PluginManager = window.PluginManager;

PluginManager.register('PlpViewMode', PlpViewModePlugin, '[data-listing="true"]');
PluginManager.register('PlpQuantityStepper', PlpQuantityStepperPlugin, '[data-plp-qty-stepper]');
PluginManager.register('PlpPricePreset', PlpPricePresetPlugin, '[data-plp-price-preset]');
PluginManager.register('PdpGalleryVideoModal', PdpGalleryVideoModalPlugin, '[data-gallery-slider]');
PluginManager.register('PdpStickyCart', PdpStickyCartPlugin, '[data-pdp-sticky-cart]');

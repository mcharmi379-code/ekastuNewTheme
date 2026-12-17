import PlpViewModePlugin from './plugin/plp-view-mode.plugin';
import PlpQuantityStepperPlugin from './plugin/plp-quantity-stepper.plugin';
import PlpPricePresetPlugin from './plugin/plp-price-preset.plugin';

const PluginManager = window.PluginManager;

PluginManager.register('PlpViewMode', PlpViewModePlugin, '[data-listing="true"]');
PluginManager.register('PlpQuantityStepper', PlpQuantityStepperPlugin, '[data-plp-qty-stepper]');
PluginManager.register('PlpPricePreset', PlpPricePresetPlugin, '[data-plp-price-preset]');

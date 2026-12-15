import enGB from './snippet/en-GB.json';
import deDE from './snippet/de-DE.json';
import './module/sw-cms/elements/ekastu-hero';
import './module/sw-cms/blocks/ekastu-hero-block';
import './module/sw-cms/elements/ekastu-features';
import './module/sw-cms/blocks/ekastu-features-block';

Shopware.Locale.extend('en-GB', enGB);
Shopware.Locale.extend('de-DE', deDE);

import template from './sw-cms-block-ekastu-gallery-buybox-block.html.twig';
import './sw-cms-block-ekastu-gallery-buybox-block.scss';

const { Store } = Shopware;

export default {
    template,
    compatConfig: Shopware.compatConfig,
    computed: {
        currentDeviceView() {
            return Store.get('cmsPage').currentCmsDeviceView;
        },

        currentDeviceViewClass() {
            return `is--${this.currentDeviceView}`;
        },
    },
};

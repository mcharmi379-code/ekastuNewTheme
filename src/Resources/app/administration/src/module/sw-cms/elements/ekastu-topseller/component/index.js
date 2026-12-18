import template from './sw-cms-el-ekastu-topseller.html.twig';
import './sw-cms-el-ekastu-topseller.scss';

/**
 * Extends the core product slider canvas: same product boxes, EKASTU header
 * with the arrows on top and the footer row.
 */
export default {
    template,

    computed: {
        sectionStyle() {
            const color = this.element.config?.sectionBackgroundColor?.value;

            return color ? { background: color } : {};
        },

        productCount() {
            return this.element.data?.products?.length || 0;
        },
    },
};

import template from './sw-cms-el-ekastu-statement.html.twig';
import './sw-cms-el-ekastu-statement.scss';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    computed: {
        iconUrl() {
            return this.element.data?.iconMedia?.url || null;
        },

        bannerStyle() {
            // Admin preview fallback; the storefront uses the theme primary colour
            return {
                backgroundColor: this.element.config.backgroundColor?.value || '#32a068',
                color: this.element.config.textColor?.value || '#fff',
            };
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-statement');
            this.initElementData('ekastu-statement');
        },
    },
};

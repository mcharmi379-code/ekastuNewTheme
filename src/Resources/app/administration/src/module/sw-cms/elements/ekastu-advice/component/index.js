import template from './sw-cms-el-ekastu-advice.html.twig';
import './sw-cms-el-ekastu-advice.scss';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    computed: {
        sectionStyle() {
            const color = this.element.config?.sectionBackgroundColor?.value;
            return color ? { background: color } : {};
        },

        bannerStyle() {
            const color = this.element.config?.bannerBackgroundColor?.value;
            return color ? { background: color } : {};
        },

        iconUrl() {
            return this.element.data?.iconMedia?.url || null;
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-advice');
            this.initElementData('ekastu-advice');
        },
    },
};

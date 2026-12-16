import template from './sw-cms-el-ekastu-newsletter.html.twig';
import './sw-cms-el-ekastu-newsletter.scss';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-newsletter');
        },
    },
};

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

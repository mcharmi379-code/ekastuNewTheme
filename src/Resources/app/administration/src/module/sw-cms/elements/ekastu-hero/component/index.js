import template from './sw-cms-el-ekastu-hero.html.twig';
import './sw-cms-el-ekastu-hero.scss';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    computed: {
        heroStyle() {
            const bg = this.element.config.backgroundColor?.value || '#32A068';
            return {
                background: `linear-gradient(90deg, ${bg} 0%, ${bg}cc 70%, #f7f8f5 100%)`,
            };
        },
        buttonStyle() {
            return {
                backgroundColor: this.element.config.buttonBgColor?.value || '#000000',
                color: this.element.config.buttonTextColor?.value || '#ffffff',
            };
        },
        mainImageUrl() {
            return this.element.data?.mainImage?.url || null;
        },
        subImages() {
            return [
                this.element.data?.subImage1?.url || null,
                this.element.data?.subImage2?.url || null,
                this.element.data?.subImage3?.url || null,
            ];
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-hero');
            this.initElementData('ekastu-hero');
        },
    },
};

import template from './sw-cms-el-ekastu-features.html.twig';
import './sw-cms-el-ekastu-features.scss';
import { isNewFeaturesElement, getDefaultCards } from '../defaults';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    computed: {
        cards() {
            const cards = this.element.config?.cards?.value;

            return Array.isArray(cards) ? cards : [];
        },

        gridStyle() {
            const cols = Number(this.element.config?.cardsPerRow?.value) || 5;

            return {
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            };
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            const isNew = isNewFeaturesElement(this.element);

            this.initElementConfig('ekastu-features');
            this.initElementData('ekastu-features');

            if (isNew) {
                this.element.config.cards.value = getDefaultCards();
            }
        },

        iconUrl(card) {
            if (!card?.iconMediaId) {
                return null;
            }

            return this.element.data?.cardMedia?.[card.iconMediaId]?.url || null;
        },
    },
};

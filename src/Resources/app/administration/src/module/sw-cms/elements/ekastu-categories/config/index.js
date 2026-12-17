import template from './sw-cms-el-config-ekastu-categories.html.twig';

const { Mixin } = Shopware;
const { Criteria } = Shopware.Data;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    inject: ['repositoryFactory'],

    computed: {
        categoryRepository() {
            return this.repositoryFactory.create('category');
        },

        categoryCriteria() {
            const criteria = new Criteria(1, 25);
            criteria.addAssociation('media');

            return criteria;
        },

        categoryIds() {
            const ids = this.element.config?.categories?.value;

            return Array.isArray(ids) ? ids : [];
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-categories');
            this.normalizeCardsPerRow();
        },

        // force whole numbers within the field limits
        normalizeCardsPerRow() {
            [
                ['cardsPerRowDesktop', 6, 8],
                ['cardsPerRowTablet', 3, 6],
                ['cardsPerRowMobile', 2, 4],
            ].forEach(([key, fallback, max]) => {
                const value = Math.round(Number(this.element.config[key]?.value)) || fallback;
                this.element.config[key].value = Math.min(max, Math.max(1, value));
            });
        },

        async onCategoriesChange(ids) {
            const categoryIds = Array.isArray(ids) ? [...ids] : [];
            this.element.config.categories.value = categoryIds;

            // refresh the canvas preview data
            if (!this.element.data || Array.isArray(this.element.data)) {
                this.element.data = {};
            }

            if (categoryIds.length < 1) {
                this.element.data.categories = [];
            } else {
                const criteria = new Criteria(1, categoryIds.length);
                criteria.setIds(categoryIds);
                criteria.addAssociation('media');

                const result = await this.categoryRepository.search(criteria, {
                    ...Shopware.Context.api,
                    inheritance: true,
                });

                this.element.data.categories = categoryIds.map((id) => result.get(id)).filter(Boolean);
            }

            this.$emit('element-update', this.element);
        },

        onMoveCategory(index, direction) {
            const target = index + direction;
            if (target < 0 || target >= this.categoryIds.length) {
                return;
            }

            const ids = [...this.categoryIds];
            [ids[index], ids[target]] = [ids[target], ids[index]];
            this.onCategoriesChange(ids);
        },

        categoryName(id) {
            const category = (this.element.data?.categories || []).find((item) => item.id === id);

            return category?.translated?.name || category?.name || id;
        },
    },
};

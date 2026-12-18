import template from './sw-cms-el-ekastu-products.html.twig';
import './sw-cms-el-ekastu-products.scss';

const { Mixin } = Shopware;
const { Criteria } = Shopware.Data;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    inject: ['repositoryFactory'],

    data() {
        return {
            products: [],
            categoryName: '',
        };
    },

    computed: {
        productRepository() {
            return this.repositoryFactory.create('product');
        },

        categoryRepository() {
            return this.repositoryFactory.create('category');
        },

        sorting() {
            return this.element.config?.sorting?.value || 'name-asc';
        },

        headingText() {
            return this.categoryName;
        },

        categoryId() {
            return this.element.config?.categoryId?.value || null;
        },

        limit() {
            return Number(this.element.config?.limit?.value) || 4;
        },

        cols() {
            return Number(this.element.config?.cardsPerRowDesktop?.value) || 4;
        },

        gridStyle() {
            return {
                gridTemplateColumns: `repeat(${this.cols}, minmax(0, 1fr))`,
            };
        },

        placeholderCount() {
            return Math.min(this.limit, this.cols);
        },
    },

    watch: {
        categoryId() {
            this.loadCategory();
            this.loadProducts();
        },

        limit() {
            this.loadProducts();
        },

        sorting() {
            this.loadProducts();
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-products');
            this.loadCategory();
            this.loadProducts();
        },

        async loadCategory() {
            if (!this.categoryId) {
                this.categoryName = '';
                return;
            }

            try {
                const category = await this.categoryRepository.get(this.categoryId, Shopware.Context.api);
                this.categoryName = category?.translated?.name || category?.name || '';
            } catch {
                this.categoryName = '';
            }
        },

        // Same sortings as the storefront resolver
        applySorting(criteria) {
            const map = {
                'name-asc': ['name', 'ASC'],
                'price-asc': ['price', 'ASC'],
                'price-desc': ['price', 'DESC'],
                newest: ['releaseDate', 'DESC'],
                topseller: ['sales', 'DESC'],
            };
            const [field, direction] = map[this.sorting] || map['name-asc'];

            criteria.addSorting(Criteria.sort(field, direction));
        },

        // Canvas preview only – the storefront uses the PHP resolver.
        async loadProducts() {
            if (!this.categoryId) {
                this.products = [];
                return;
            }

            const criteria = new Criteria(1, this.limit);
            criteria.addFilter(Criteria.equals('categoriesRo.id', this.categoryId));
            criteria.addFilter(Criteria.equals('parentId', null));
            criteria.addAssociation('cover.media');
            this.applySorting(criteria);

            try {
                const result = await this.productRepository.search(criteria, {
                    ...Shopware.Context.api,
                    inheritance: true,
                });
                this.products = Array.from(result);
            } catch {
                this.products = [];
            }
        },

        productName(product) {
            return product?.translated?.name || product?.name || '';
        },

        productImage(product) {
            return product?.cover?.media?.url || null;
        },

        productPrice(product) {
            const gross = product?.price?.[0]?.gross;

            return typeof gross === 'number' ? `€${gross.toFixed(2)}` : '';
        },
    },
};

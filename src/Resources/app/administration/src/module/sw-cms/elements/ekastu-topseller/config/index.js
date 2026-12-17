import template from './sw-cms-el-config-ekastu-topseller.html.twig';

/**
 * Extends the core product slider config: every core setting stays, the
 * EKASTU fields are added through template blocks.
 */
export default {
    template,

    methods: {
        createdComponent() {
            this.$super('createdComponent');

            // ensure the EKASTU keys exist on elements saved before they were added
            const defaults = {
                label: '',
                viewAllLabel: '',
                viewAllUrl: '',
                viewAllNewTab: false,
                showCount: true,
                sectionBackgroundColor: '',
            };
            Object.entries(defaults).forEach(([key, value]) => {
                if (!this.element.config[key]) {
                    this.element.config[key] = { source: 'static', value };
                }
            });
        },
    },
};

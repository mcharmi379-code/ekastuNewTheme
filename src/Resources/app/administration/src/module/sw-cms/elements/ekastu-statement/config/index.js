import template from './sw-cms-el-config-ekastu-statement.html.twig';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    inject: ['repositoryFactory'],

    data() {
        return {
            mediaModalIsOpen: false,
        };
    },

    computed: {
        mediaRepository() {
            return this.repositoryFactory.create('media');
        },

        uploadTag() {
            return `cms-el-ekastu-statement-${this.element.id}-icon`;
        },

        defaultFolderName() {
            return this.cmsPageState?.pageEntityName || 'cms_page';
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-statement');
        },

        setIcon(media) {
            this.element.config.iconMedia.value = media ? media.id : null;

            if (!this.element.data || Array.isArray(this.element.data)) {
                this.element.data = {};
            }
            this.element.data.iconMedia = media || null;

            this.$emit('element-update', this.element);
        },

        async onIconUpload({ targetId }) {
            this.setIcon(await this.mediaRepository.get(targetId));
        },

        onIconRemove() {
            this.setIcon(null);
        },

        onOpenMediaModal() {
            this.mediaModalIsOpen = true;
        },

        onCloseMediaModal() {
            this.mediaModalIsOpen = false;
        },

        onSelectionChanges(selection) {
            const media = selection?.[0];
            if (media) {
                this.setIcon(media);
            }
            this.onCloseMediaModal();
        },
    },
};

import template from './sw-cms-el-config-ekastu-hero.html.twig';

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
            activeMediaField: null,
        };
    },

    computed: {
        mediaRepository() {
            return this.repositoryFactory.create('media');
        },

        uploadTag() {
            return `cms-el-ekastu-hero-${this.element.id}`;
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
            this.initElementConfig('ekastu-hero');
        },

        async onImageUpload({ targetId }, field) {
            const mediaEntity = await this.mediaRepository.get(targetId);
            this.element.config[field].value = mediaEntity.id;
            this.updateElementData(field, mediaEntity);
            this.$emit('element-update', this.element);
        },

        onImageRemove(field) {
            this.element.config[field].value = null;
            this.updateElementData(field, null);
            this.$emit('element-update', this.element);
        },

        onOpenMediaModal(field) {
            this.activeMediaField = field;
            this.mediaModalIsOpen = true;
        },

        onCloseMediaModal() {
            this.mediaModalIsOpen = false;
            this.activeMediaField = null;
        },

        onSelectionChanges(mediaEntity) {
            const media = mediaEntity[0];
            if (!media || !this.activeMediaField) {
                return;
            }

            this.element.config[this.activeMediaField].value = media.id;
            this.updateElementData(this.activeMediaField, media);
            this.$emit('element-update', this.element);
            this.onCloseMediaModal();
        },

        updateElementData(field, media) {
            if (!this.element.data) {
                this.element.data = {};
            }
            this.element.data[field] = media;
        },
    },
};

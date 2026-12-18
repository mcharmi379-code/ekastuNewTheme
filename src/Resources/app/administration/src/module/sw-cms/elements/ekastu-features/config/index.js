import template from './sw-cms-el-config-ekastu-features.html.twig';
import './sw-cms-el-config-ekastu-features.scss';
import { isNewFeaturesElement, getDefaultCards } from '../defaults';

const { Mixin } = Shopware;
const { createId } = Shopware.Utils;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    inject: ['repositoryFactory'],

    data() {
        return {
            openCardIds: [],
            mediaModalCardIndex: null,
        };
    },

    computed: {
        mediaRepository() {
            return this.repositoryFactory.create('media');
        },

        cards() {
            const cards = this.element.config?.cards?.value;

            return Array.isArray(cards) ? cards : [];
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
            const isNew = isNewFeaturesElement(this.element);

            this.initElementConfig('ekastu-features');

            if (isNew) {
                this.element.config.cards.value = getDefaultCards();
            }

            this.normalizeCards();
            this.normalizeCardsPerRow();
        },

        // Older saves may contain decimals (e.g. 1.03): force a whole number 1–6
        normalizeCardsPerRow() {
            const value = Math.round(Number(this.element.config.cardsPerRow?.value)) || 5;
            this.element.config.cardsPerRow.value = Math.min(6, Math.max(1, value));
        },

        /**
         * Gives every card a stable id and a fresh object/array instance.
         * Fresh instances make sure the config is never shared with the
         * defaults or the translated fallback, so changes are always saved.
         */
        normalizeCards() {
            const cards = this.cards.map((card) => ({
                id: card?.id || createId(),
                iconMediaId: card?.iconMediaId || null,
                title: card?.title || '',
                text: card?.text || '',
            }));

            this.element.config.cards.value = cards;
        },

        setCards(cards) {
            this.element.config.cards.value = cards;
            this.$emit('element-update', this.element);
        },

        updateCard(index, patch) {
            const cards = this.cards.map((card, i) => (i === index ? { ...card, ...patch } : card));
            this.setCards(cards);
        },

        uploadTag(card) {
            return `cms-el-ekastu-features-${this.element.id}-${card.id}`;
        },

        isCardOpen(card) {
            return this.openCardIds.includes(card.id);
        },

        toggleCard(card) {
            this.openCardIds = this.isCardOpen(card)
                ? this.openCardIds.filter((id) => id !== card.id)
                : [...this.openCardIds, card.id];
        },

        onAddCard() {
            const card = {
                id: createId(),
                iconMediaId: null,
                title: 'Neues Feature',
                text: 'Beschreibung des Features.',
            };

            this.setCards([...this.cards, card]);
            this.openCardIds = [...this.openCardIds, card.id];
        },

        onRemoveCard(index) {
            const removed = this.cards[index];
            this.setCards(this.cards.filter((_, i) => i !== index));
            this.openCardIds = this.openCardIds.filter((id) => id !== removed?.id);
        },

        onMoveCard(index, direction) {
            const target = index + direction;
            if (target < 0 || target >= this.cards.length) {
                return;
            }

            const cards = [...this.cards];
            [cards[index], cards[target]] = [cards[target], cards[index]];
            this.setCards(cards);
        },

        setCardMedia(index, media) {
            if (!this.element.data || Array.isArray(this.element.data)) {
                this.element.data = {};
            }

            if (media) {
                this.element.data.cardMedia = {
                    ...(this.element.data.cardMedia || {}),
                    [media.id]: media,
                };
            }

            this.updateCard(index, { iconMediaId: media ? media.id : null });
        },

        async onIconUpload(index, { targetId }) {
            const media = await this.mediaRepository.get(targetId);
            this.setCardMedia(index, media);
        },

        onIconRemove(index) {
            this.setCardMedia(index, null);
        },

        onOpenMediaModal(index) {
            this.mediaModalCardIndex = index;
        },

        onCloseMediaModal() {
            this.mediaModalCardIndex = null;
        },

        onMediaSelectionChange(selection) {
            const media = selection?.[0];
            if (media && this.mediaModalCardIndex !== null) {
                this.setCardMedia(this.mediaModalCardIndex, media);
            }

            this.onCloseMediaModal();
        },
    },
};

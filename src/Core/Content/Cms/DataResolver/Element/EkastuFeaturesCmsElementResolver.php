<?php declare(strict_types=1);

namespace EkastuSafetyTheme\Core\Content\Cms\DataResolver\Element;

use Shopware\Core\Content\Cms\Aggregate\CmsSlot\CmsSlotEntity;
use Shopware\Core\Content\Cms\DataResolver\CriteriaCollection;
use Shopware\Core\Content\Cms\DataResolver\Element\AbstractCmsElementResolver;
use Shopware\Core\Content\Cms\DataResolver\Element\ElementDataCollection;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\ResolverContext;
use Shopware\Core\Content\Media\MediaDefinition;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Criteria;
use Shopware\Core\Framework\Struct\ArrayStruct;

/**
 * Loads the uploaded icon images of the EKASTU Features cards.
 * The template reads them from element.data.cardMedia[<mediaId>].
 */
class EkastuFeaturesCmsElementResolver extends AbstractCmsElementResolver
{
    public function getType(): string
    {
        return 'ekastu-features';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        $mediaIds = $this->getIconMediaIds($slot);
        if ($mediaIds === []) {
            return null;
        }

        $criteriaCollection = new CriteriaCollection();
        $criteriaCollection->add('media_' . $slot->getUniqueIdentifier(), MediaDefinition::class, new Criteria($mediaIds));

        return $criteriaCollection;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $cardMedia = [];
        $searchResult = $result->get('media_' . $slot->getUniqueIdentifier());

        if ($searchResult) {
            foreach ($this->getIconMediaIds($slot) as $mediaId) {
                $media = $searchResult->get($mediaId);
                if ($media) {
                    $cardMedia[$mediaId] = $media;
                }
            }
        }

        $slot->setData(new ArrayStruct(['cardMedia' => $cardMedia]));
    }

    /**
     * @return list<string>
     */
    private function getIconMediaIds(CmsSlotEntity $slot): array
    {
        $cardsConfig = $slot->getFieldConfig()->get('cards');
        if (!$cardsConfig || !$cardsConfig->isStatic() || !\is_array($cardsConfig->getValue())) {
            return [];
        }

        $ids = [];
        foreach ($cardsConfig->getValue() as $card) {
            $id = \is_array($card) ? ($card['iconMediaId'] ?? null) : null;
            if (\is_string($id) && $id !== '') {
                $ids[$id] = $id;
            }
        }

        return array_values($ids);
    }
}

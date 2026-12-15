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

class EkastuHeroCmsElementResolver extends AbstractCmsElementResolver
{
    private const MEDIA_FIELDS = [
        'mainImage',
    ];

    public function getType(): string
    {
        return 'ekastu-hero';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        $config = $slot->getFieldConfig();
        $mediaIds = [];

        foreach (self::MEDIA_FIELDS as $field) {
            $fieldConfig = $config->get($field);
            if ($fieldConfig && $fieldConfig->isStatic() && $fieldConfig->getValue()) {
                $mediaIds[] = $fieldConfig->getValue();
            }
        }

        if ($mediaIds === []) {
            return null;
        }

        $criteria = new Criteria($mediaIds);
        $criteriaCollection = new CriteriaCollection();
        $criteriaCollection->add('media_' . $slot->getUniqueIdentifier(), MediaDefinition::class, $criteria);

        return $criteriaCollection;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $config = $slot->getFieldConfig();
        $data = new ArrayStruct();
        $slot->setData($data);

        $searchResult = $result->get('media_' . $slot->getUniqueIdentifier());
        if (!$searchResult) {
            return;
        }

        foreach (self::MEDIA_FIELDS as $field) {
            $fieldConfig = $config->get($field);
            if ($fieldConfig && $fieldConfig->isStatic() && $fieldConfig->getValue()) {
                $media = $searchResult->get($fieldConfig->getValue());
                if ($media) {
                    $data->set($field, $media);
                }
            }
        }
    }
}

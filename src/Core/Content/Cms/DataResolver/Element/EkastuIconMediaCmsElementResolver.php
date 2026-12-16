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
 * Loads the icon image ("iconMedia" config field) of an EKASTU element.
 * Registered once per element type in services.xml. Template: element.data.iconMedia.
 */
class EkastuIconMediaCmsElementResolver extends AbstractCmsElementResolver
{
    public function __construct(private readonly string $type)
    {
    }

    public function getType(): string
    {
        return $this->type;
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        $mediaId = $this->getIconMediaId($slot);
        if ($mediaId === null) {
            return null;
        }

        $criteriaCollection = new CriteriaCollection();
        $criteriaCollection->add('media_' . $slot->getUniqueIdentifier(), MediaDefinition::class, new Criteria([$mediaId]));

        return $criteriaCollection;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $data = new ArrayStruct();
        $slot->setData($data);

        $mediaId = $this->getIconMediaId($slot);
        $searchResult = $result->get('media_' . $slot->getUniqueIdentifier());

        if ($mediaId !== null && $searchResult && $media = $searchResult->get($mediaId)) {
            $data->set('iconMedia', $media);
        }
    }

    private function getIconMediaId(CmsSlotEntity $slot): ?string
    {
        $config = $slot->getFieldConfig()->get('iconMedia');
        if (!$config || !$config->isStatic()) {
            return null;
        }

        $value = $config->getValue();

        return \is_string($value) && $value !== '' ? $value : null;
    }
}

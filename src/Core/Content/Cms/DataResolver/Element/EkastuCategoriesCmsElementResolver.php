<?php declare(strict_types=1);

namespace EkastuSafetyTheme\Core\Content\Cms\DataResolver\Element;

use Shopware\Core\Content\Category\CategoryDefinition;
use Shopware\Core\Content\Category\CategoryEntity;
use Shopware\Core\Content\Cms\Aggregate\CmsSlot\CmsSlotEntity;
use Shopware\Core\Content\Cms\DataResolver\CriteriaCollection;
use Shopware\Core\Content\Cms\DataResolver\Element\AbstractCmsElementResolver;
use Shopware\Core\Content\Cms\DataResolver\Element\ElementDataCollection;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\ResolverContext;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Criteria;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Filter\EqualsFilter;
use Shopware\Core\Framework\Struct\ArrayStruct;

/**
 * Loads the categories selected in the EKASTU Categories element (with their
 * image) in the order chosen in the admin. Template: element.data.categories.
 */
class EkastuCategoriesCmsElementResolver extends AbstractCmsElementResolver
{
    public function getType(): string
    {
        return 'ekastu-categories';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        $ids = $this->getCategoryIds($slot);
        if ($ids === []) {
            return null;
        }

        $criteria = new Criteria($ids);
        $criteria->addAssociation('media');
        $criteria->addFilter(new EqualsFilter('active', true));

        $criteriaCollection = new CriteriaCollection();
        $criteriaCollection->add('categories_' . $slot->getUniqueIdentifier(), CategoryDefinition::class, $criteria);

        return $criteriaCollection;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $categories = [];
        $searchResult = $result->get('categories_' . $slot->getUniqueIdentifier());

        if ($searchResult) {
            foreach ($this->getCategoryIds($slot) as $id) {
                $category = $searchResult->get($id);
                if ($category instanceof CategoryEntity) {
                    $categories[] = $category;
                }
            }
        }

        $slot->setData(new ArrayStruct(['categories' => $categories]));
    }

    /**
     * @return list<string>
     */
    private function getCategoryIds(CmsSlotEntity $slot): array
    {
        $config = $slot->getFieldConfig()->get('categories');
        if (!$config || !$config->isStatic() || !\is_array($config->getValue())) {
            return [];
        }

        $ids = [];
        foreach ($config->getValue() as $id) {
            if (\is_string($id) && $id !== '') {
                $ids[$id] = $id;
            }
        }

        return array_values($ids);
    }
}

<?php declare(strict_types=1);

namespace EkastuSafetyTheme\Core\Content\Cms\DataResolver\Element;

use Shopware\Core\Content\Category\CategoryDefinition;
use Shopware\Core\Content\Category\CategoryEntity;
use Shopware\Core\Content\Cms\Aggregate\CmsSlot\CmsSlotEntity;
use Shopware\Core\Content\Cms\DataResolver\CriteriaCollection;
use Shopware\Core\Content\Cms\DataResolver\Element\AbstractCmsElementResolver;
use Shopware\Core\Content\Cms\DataResolver\Element\ElementDataCollection;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\ResolverContext;
use Shopware\Core\Content\Product\SalesChannel\Listing\ProductListingLoader;
use Shopware\Core\Content\ProductStream\Service\ProductStreamBuilderInterface;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Criteria;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Filter\EqualsFilter;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Filter\MultiFilter;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Sorting\FieldSorting;
use Shopware\Core\Framework\Struct\ArrayStruct;

/**
 * EKASTU Category Products: loads the products of one category (manual
 * assignment incl. sub-categories, or the category's dynamic product group)
 * through the core listing loader, so variants, closeout and visibility rules
 * behave exactly like on the category page.
 * Template: element.data.category / element.data.products
 */
class EkastuProductsCmsElementResolver extends AbstractCmsElementResolver
{
    private const SORTINGS = [
        'name-asc' => ['name', FieldSorting::ASCENDING],
        'price-asc' => ['cheapestPrice', FieldSorting::ASCENDING],
        'price-desc' => ['cheapestPrice', FieldSorting::DESCENDING],
        'newest' => ['releaseDate', FieldSorting::DESCENDING],
        'topseller' => ['sales', FieldSorting::DESCENDING],
    ];

    public function __construct(
        private readonly ProductListingLoader $listingLoader,
        private readonly ProductStreamBuilderInterface $productStreamBuilder,
    ) {
    }

    public function getType(): string
    {
        return 'ekastu-products';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        $categoryId = $this->getStaticString($slot, 'categoryId');
        if ($categoryId === null) {
            return null;
        }

        $criteria = new Criteria([$categoryId]);
        $criteria->addFilter(new EqualsFilter('active', true));

        $collection = new CriteriaCollection();
        $collection->add($this->key($slot), CategoryDefinition::class, $criteria);

        return $collection;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $data = ['category' => null, 'products' => []];
        $categoryId = $this->getStaticString($slot, 'categoryId');
        $category = $categoryId ? $result->get($this->key($slot))?->get($categoryId) : null;

        if ($category instanceof CategoryEntity) {
            $data['category'] = $category;
            $salesChannelContext = $resolverContext->getSalesChannelContext();

            $limit = (int) ($slot->getFieldConfig()->get('limit')?->getValue() ?? 4);
            $criteria = new Criteria();
            $criteria->setLimit(max(1, min(24, $limit)));
            $criteria->addAssociation('cover');

            if ($category->getProductAssignmentType() === CategoryDefinition::PRODUCT_ASSIGNMENT_TYPE_PRODUCT_STREAM
                && $category->getProductStreamId()
            ) {
                $filters = $this->productStreamBuilder->buildFilters(
                    $category->getProductStreamId(),
                    $salesChannelContext->getContext()
                );
                $criteria->addFilter(new MultiFilter(MultiFilter::CONNECTION_AND, $filters));
            } else {
                $criteria->addFilter(new EqualsFilter('product.categoriesRo.id', $category->getId()));
            }

            $sorting = (string) ($slot->getFieldConfig()->get('sorting')?->getValue() ?? 'name-asc');
            [$field, $direction] = self::SORTINGS[$sorting] ?? self::SORTINGS['name-asc'];
            $criteria->addSorting(new FieldSorting($field, $direction));

            $data['products'] = array_values(
                $this->listingLoader->load($criteria, $salesChannelContext)->getEntities()->getElements()
            );
        }

        $slot->setData(new ArrayStruct($data));
    }

    private function key(CmsSlotEntity $slot): string
    {
        return 'ekastu_products_category_' . $slot->getUniqueIdentifier();
    }

    private function getStaticString(CmsSlotEntity $slot, string $field): ?string
    {
        $config = $slot->getFieldConfig()->get($field);
        if (!$config || !$config->isStatic()) {
            return null;
        }

        $value = $config->getValue();

        return \is_string($value) && $value !== '' ? $value : null;
    }
}

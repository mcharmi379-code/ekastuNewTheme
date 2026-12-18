<?php declare(strict_types=1);

namespace EkastuSafetyTheme\Subscriber;

use Shopware\Core\Content\Category\Service\NavigationLoaderInterface;
use Shopware\Core\Content\Product\SalesChannel\Listing\AbstractProductListingRoute;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Criteria;
use Shopware\Core\Framework\Struct\ArrayStruct;
use Shopware\Core\System\SalesChannel\SalesChannelContext;
use Shopware\Storefront\Page\Navigation\NavigationPageLoadedEvent;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;
use Symfony\Component\HttpFoundation\Request;

class PlpNavigationSubscriber implements EventSubscriberInterface
{
    public function __construct(
        private readonly NavigationLoaderInterface $navigationLoader,
        private readonly AbstractProductListingRoute $productListingRoute
    ) {
    }

    public static function getSubscribedEvents(): array
    {
        return [
            NavigationPageLoadedEvent::class => 'onNavigationPageLoaded',
        ];
    }

    public function onNavigationPageLoaded(NavigationPageLoadedEvent $event): void
    {
        $salesChannelContext = $event->getSalesChannelContext();
        $salesChannel = $salesChannelContext->getSalesChannel();
        $rootId = $salesChannel->getNavigationCategoryId();

        if ($rootId === '') {
            return;
        }

        $page = $event->getPage();
        $activeId = $page->getNavigationId() ?? $rootId;
        $depth = $salesChannel->getNavigationCategoryDepth();

        $tree = $this->navigationLoader->load($activeId, $salesChannelContext, $rootId, $depth);
        $page->addExtension('ekastuNavigationTree', $tree);

        $expandedCategoryIds = explode('|', trim($tree->getActive()?->getPath() ?? '', '|'));
        $expandedCategoryIds[] = $activeId;
        $categoryCounts = [];

        foreach ($tree->getTree() as $item) {
            $category = $item->getCategory();
            $categoryCounts[$category->getId()] = $this->getProductCount($category->getId(), $salesChannelContext);

            if (!\in_array($category->getId(), $expandedCategoryIds, true)) {
                continue;
            }

            foreach ($item->getChildren() as $childItem) {
                $childCategory = $childItem->getCategory();
                $categoryCounts[$childCategory->getId()] = $this->getProductCount($childCategory->getId(), $salesChannelContext);
            }
        }

        $page->addExtension('ekastuCategoryCounts', new ArrayStruct($categoryCounts));
    }

    private function getProductCount(string $categoryId, SalesChannelContext $context): int
    {
        $criteria = new Criteria();
        $criteria->setLimit(1);
        $criteria->setTotalCountMode(Criteria::TOTAL_COUNT_MODE_EXACT);

        return $this->productListingRoute
            ->load($categoryId, new Request(), $context, $criteria)
            ->getResult()
            ->getTotal();
    }
}

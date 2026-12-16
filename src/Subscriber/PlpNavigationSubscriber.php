<?php declare(strict_types=1);

namespace EkastuSafetyTheme\Subscriber;

use Shopware\Core\Content\Category\Service\NavigationLoaderInterface;
use Shopware\Storefront\Page\Navigation\NavigationPageLoadedEvent;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;

class PlpNavigationSubscriber implements EventSubscriberInterface
{
    public function __construct(
        private readonly NavigationLoaderInterface $navigationLoader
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
    }
}

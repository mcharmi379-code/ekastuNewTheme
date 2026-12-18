<?php declare(strict_types=1);

namespace EkastuSafetyTheme\Core\Content\Product\SalesChannel\Listing\Filter;

use Shopware\Core\Content\Product\SalesChannel\Listing\Filter;
use Shopware\Core\Content\Product\SalesChannel\Listing\Filter\AbstractListingFilterHandler;
use Shopware\Core\Framework\Adapter\Request\RequestParamHelper;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Aggregation\Bucket\FilterAggregation;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Aggregation\Metric\CountAggregation;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Filter\RangeFilter;
use Shopware\Core\Framework\Plugin\Exception\DecorationPatternException;
use Shopware\Core\System\SalesChannel\SalesChannelContext;
use Symfony\Component\HttpFoundation\Request;

class DiscountedListingFilterHandler extends AbstractListingFilterHandler
{
    public const FILTER_ENABLED_REQUEST_PARAM = 'discounted-filter';

    public function getDecorated(): AbstractListingFilterHandler
    {
        throw new DecorationPatternException(self::class);
    }

    public function create(Request $request, SalesChannelContext $context): ?Filter
    {
        if (!$request->request->get(self::FILTER_ENABLED_REQUEST_PARAM, true)) {
            return null;
        }

        $filtered = (bool) RequestParamHelper::get($request, 'discounted', false);
        $discountFilter = new RangeFilter('product.cheapestPrice.percentage', [RangeFilter::GT => 0]);

        return new Filter(
            'discounted',
            $filtered === true,
            [
                new FilterAggregation(
                    'discounted-filter',
                    new CountAggregation('discounted', 'product.id'),
                    [$discountFilter]
                ),
            ],
            $discountFilter,
            $filtered
        );
    }
}

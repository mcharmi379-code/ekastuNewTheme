<?php declare(strict_types=1);

namespace EkastuSafetyTheme\Core\Content\Cms\DataResolver\Element;

use Shopware\Core\Content\Product\Cms\ProductSliderCmsElementResolver;

/**
 * EKASTU Top-Seller: exactly the core product slider data (manual products or
 * dynamic product group with sorting/limit), only registered for its own type.
 * Template: element.data.products (ProductSliderStruct)
 */
class EkastuTopSellerCmsElementResolver extends ProductSliderCmsElementResolver
{
    public function getType(): string
    {
        return 'ekastu-topseller';
    }
}

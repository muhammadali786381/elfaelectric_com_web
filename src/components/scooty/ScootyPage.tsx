import type { Product } from "@/data/products/types";
import ScootyHero from "@/components/scooty/ScootyHero";
import ScootyHighlight from "@/components/scooty/ScootyHighlight";
import ProductCoreFeatures from "@/components/product/ProductCoreFeatures";
import ProductAdvancedFeatures from "@/components/product/ProductAdvancedFeatures";
import ProductSpecs from "@/components/product/ProductSpecs";
import ProductGallery from "@/components/product/ProductGallery";
import ReelsCarousel from "@/components/sections/ReelsCarousel";
import SavingsCalculator from "@/components/sections/SavingsCalculatorCard";
import { videoLinks } from "@/data/video-links";
import CustomerTestimonials from "@/components/sections/CustomerTestimonials";
import AdventureCTA from "@/components/sections/AdventureCTA";

import ScootyMetaSection from "@/components/scooty/ScootyMetaSection";

/** EV-1 Scooty dedicated page — lighter, modern personality vs EV-125 */
export default function ScootyPage({ product }: { product: Product }) {
  return (
    <main className="flex-1">
      {/* Hero: larger scooty, no partition, urban grid bg */}
      <ScootyHero product={product} />

      {/* Scooty Highlight Section */}
      <ScootyHighlight />

      {/* Core Features: animated emerge from scooty */}
      <ProductCoreFeatures
        hideImageWhenStacked
        features={product.coreFeatures}
        centerImage={product.coreFeatureImage}
        productName={product.name}
      />
      <SavingsCalculator productId={product.calculatorId} />

      {/* Advanced Features */}
      <ProductAdvancedFeatures features={product.advancedFeatures} />

      {/* Specifications */}
      <ProductSpecs groups={product.specs} />

      {/* Product Gallery */}
      <ProductGallery
        shortName={product.shortName}
        buyHref={product.buyHref}
        images={product.galleryImages}
      />

      {/* <ReelsCarousel reels={videoLinks} /> */}

      {/* Top Performing on Meta
      <ScootyMetaSection /> */}

      <CustomerTestimonials />

      {/* CTA */}
      <AdventureCTA buyHref={product.buyHref} />

      {/* Marquee */}

    </main>
  );
}

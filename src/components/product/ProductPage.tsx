import type { Product } from "@/data/products/types";
import ProductHero from "@/components/product/ProductHero";
import ProductColorCarousel from "@/components/product/ProductColorCarousel";
import ProductCoreFeatures from "@/components/product/ProductCoreFeatures";
import ProductAdvancedFeatures from "@/components/product/ProductAdvancedFeatures";
import ProductMobileApp from "@/components/product/ProductMobileApp";
import ProductSpecs from "@/components/product/ProductSpecs";
import ProductGallery from "@/components/product/ProductGallery";
import ReelsCarousel from "@/components/sections/ReelsCarousel";
import SavingsCalculator from "@/components/sections/SavingsCalculatorCard";
import { videoLinks } from "@/data/video-links";
import CustomerTestimonials from "@/components/sections/CustomerTestimonials";
import AdventureCTA from "@/components/sections/AdventureCTA";

import FinalCTA from "../sections/FinalCTA";

/** Shared product page layout — pass EV-125 / EV-1 (etc.) data. */
export default function ProductPage({ product }: { product: Product }) {
  const appFeature = product.advancedFeatures.find((f) => f.title === "Mobile App");
  const otherFeatures = product.advancedFeatures.filter((f) => f.title !== "Mobile App");

  return (
    <main className="flex-1">
      <ProductHero product={product} />
      {/* <ProductColorCarousel title={product.colorTitle} images={product.colorImages} /> */}
      <ProductCoreFeatures
        features={product.coreFeatures}
        centerImage={product.coreFeatureImage}
        productName={product.name}
      />
      <SavingsCalculator productId={product.calculatorId} />
      <ProductAdvancedFeatures features={otherFeatures} />
      {appFeature && <ProductMobileApp feature={appFeature} />}
      <ProductSpecs groups={product.specs} />
      {/* <FinalCTA/> */}
      <ProductGallery
        shortName={product.shortName}
        buyHref={product.buyHref}
        images={product.galleryImages}
      />
      {/* <ReelsCarousel reels={videoLinks} /> */}
      <CustomerTestimonials />
      <AdventureCTA buyHref={product.buyHref} />

    </main>
  );
}

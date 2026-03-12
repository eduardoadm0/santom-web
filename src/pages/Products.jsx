import { ProductsHero } from '../components/products/ProductsHero';
import { ProductsIntro } from '../components/products/ProductsIntro';
import { ProductsHome } from '../components/products/ProductsHome';
import { ProductsPro } from '../components/products/ProductsPro';
import { ProductsEcosystem } from '../components/products/ProductsEcosystem';
import { ProductsExplore } from '../components/products/ProductsExplore';
import { ProductsCTA } from '../components/products/ProductsCTA';

export function Products() {
  return (
    <> 
      <ProductsHero />
      <ProductsIntro />
      <ProductsExplore />
      <ProductsHome />
      <ProductsPro />
      <ProductsEcosystem />
      <ProductsCTA />
    </>
  );
}

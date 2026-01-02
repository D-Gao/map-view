import { Suspense } from 'react';
import FirstSection from '@/components/first-section';
import Footer from '@/components/footer';
import Destination from '@/components/section/destination';
import Edicola from '@/components/section/edicola';
import MenuSection from '@/components/section/menu-section';

export default function Home() {
  return (
    <main className="min-h-dvh bg-background">
      <div className="px-6  bg-background">
        {/* <div className="mx-auto max-w-7xl">
          <Suspense fallback={<CarouselSkeleton />}>
            <ProductCarousel />
          </Suspense>
        </div> */}
      </div>
      {/* <FadeInSection>
        <ProductsWithFilters />
      </FadeInSection> */}
      {/*  <FadeInSection> */}

      <FirstSection />
      <Edicola />
      <MenuSection />
      <Destination />
      {/*  </FadeInSection> */}
      <Footer />
    </main>
  );
}

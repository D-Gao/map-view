import Bao from '@/assets/svgs/bao.svg';
import Gyoza from '@/assets/svgs/gyoza.svg';
import Ramen from '@/assets/svgs/ramen.svg';
import Onigiri from '@/assets/svgs/onigiri.svg';
import Sfiziosita from '@/assets/svgs/sfiziosita.svg';
import Donburi from '@/assets/svgs/donburi.svg';
import BubblePop from '../custom-ui/bubble-pop';
import { Suspense } from 'react';

export default async function MenuSection() {
  return (
    <section id="menu" className="mt-10">
      <div className="sm:grid hidden min-h-dvh grid-cols-12 grid-rows-12 p-4 gap-2 relative overflow-hidden">
        <div
          id="menu-text"
          className="col-start-1 col-span-4 row-start-1 row-span-3 flex flex-col justify-center z-10 pl-4"
        >
          <h2 className=" font-caprasimo text-8xl  text-arancio-300 [-webkit-text-stroke:2px_black] text-shadow-rosso-800 text-shadow-medium ">
            Menù
          </h2>
          <h3 className="text-2xl font-semibold">Scopri i nostri piatti</h3>
        </div>

        <div
          id="donburi"
          className="col-start-5 col-span-8 row-start-1 row-span-4 flex items-center justify-center"
        >
          <Suspense>
            <BubblePop redirectLink={'donburi'}>
              <Donburi className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div
          id="donburi"
          className="col-start-1 col-span-5 row-start-4 row-span-5 flex items-center justify-center z-10"
        >
          <Suspense>
            <BubblePop redirectLink={'sfiziosita'}>
              <Sfiziosita className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div className="col-start-6 col-span-3 row-start-5 row-span-3 flex items-center justify-center z-20">
          <Suspense>
            <BubblePop redirectLink={'ramen'}>
              <Ramen className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div className="col-start-9 col-span-4 row-start-4 row-span-5 flex items-center justify-center">
          <Suspense>
            <BubblePop redirectLink={'bao'}>
              <Bao className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div className="col-start-1 col-span-5 row-start-9 row-span-4 flex items-center justify-center">
          <Suspense>
            <BubblePop redirectLink={'gyoza'}>
              <Gyoza className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div className="col-start-6 col-span-7 row-start-8 row-span-5 flex items-center justify-center z-10">
          <Suspense>
            <BubblePop redirectLink={'onigiri'}>
              <Onigiri className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>
      </div>

      <div className="sm:hidden grid min-h-dvh grid-cols-1 2 p-4 gap-[-10px] relative overflow-hidden">
        <div id="menu-text" className=" flex flex-col justify-center z-10 pl-4">
          <h2 className=" font-caprasimo  text-6xl  text-arancio-300 [-webkit-text-stroke:1px_black] text-shadow-rosso-800 text-shadow-medium ">
            Menù
          </h2>
          <h3 className="text-2xl font-semibold">Scopri i nostri piatti</h3>
        </div>

        <div className="flex items-center justify-end -mb-2.5">
          <Suspense>
            <BubblePop redirectLink={'ramen'}>
              <Ramen className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div id="donburi" className="flex items-center justify-start  -mb-2.5">
          <Suspense>
            <BubblePop redirectLink={'donburi'}>
              <Donburi className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div id="donburi" className="flex items-center justify-end z-10  -mb-2.5">
          <Suspense>
            <BubblePop redirectLink={'sfiziosita'}>
              <Sfiziosita className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div className="flex items-center justify-start  -mb-2.5">
          <Suspense>
            <BubblePop redirectLink={'gyoza'}>
              <Gyoza className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div className="flex items-center justify-end  -mb-2.5">
          <Suspense>
            <BubblePop redirectLink={'bao'}>
              <Bao className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>

        <div className="flex items-center justify-start  -mb-2.5">
          <Suspense>
            <BubblePop redirectLink={'onigiri'}>
              <Onigiri className="w-full h-full" />
            </BubblePop>
          </Suspense>
        </div>
      </div>
    </section>
  );
}

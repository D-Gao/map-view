import CodexVerticale from '@/assets/svgs/codex-verticale.svg';
import MICRamen from '@/assets/svgs/codex-ramen.svg';
import MangaScroll from '@/components/custom-ui/manga-scroll-mobile';
import { MenuIcon } from '@/components/custom-ui/menu-icon';
import { Button } from '@/components/ui/button';
import SimpleDynamicInput from '@/components/custom-ui/dynamic-input';
import Left from '@/assets/svgs/left.svg';
import Right from '@/assets/svgs/right.svg';
import Next from '@/assets/svgs/next.svg';
import Previous from '@/assets/svgs/previous.svg';

export function ChapterContentMobile() {
  return (
    <div className="flex flex-col text-white h-dvh gap-1">
      <div className="flex flex-col justify-around  items-center -mt-12 -mb-15">
        <CodexVerticale className=" rotate-90 h-50 logo-class-name "></CodexVerticale>
        <MenuIcon className=" absolute top-5 right-3 cursor-pointer p-1.5 rounded-lg border-2 border-white w-12" />
      </div>
      <div className="grow flex justify-center items-center ">
        <MangaScroll
          images={[
            // 1. Cover - Forest
            'https://picsum.photos/id/15/800/1200',
            // 2. Notebook
            'https://picsum.photos/id/24/800/1200',
            // 3. Coffee
            'https://picsum.photos/id/42/800/1200',
            // 4. Coastline
            'https://picsum.photos/id/48/800/1200',
            // 5. Lighthouse
            'https://picsum.photos/id/58/800/1200',
            // 6. Workspace
            'https://picsum.photos/id/60/800/1200',
            // 7. Mountains
            'https://picsum.photos/id/116/800/1200',
            // 8. Architecture
            'https://picsum.photos/id/128/800/1200',
            // 9. Autumn
            'https://picsum.photos/id/164/800/1200',
            // 10. City Street
            'https://picsum.photos/id/180/800/1200',
            // 11. Foggy River
            'https://picsum.photos/id/206/800/1200',
            // 12. Castle
            'https://picsum.photos/id/217/800/1200',
            'https://picsum.photos/id/218/800/1200',
          ]}
        ></MangaScroll>
      </div>
      <div className="px-2 flex justify-center items-center gap-4 w-full">
        <Left className="cursor-pointer w-12" />
        <Previous className="cursor-pointer w-12" />
        <div className=" flex gap-2 text-md">
          <SimpleDynamicInput />

          <p className="text-white font-bold ">/15</p>
          <Button
            variant="empty"
            className="border aspect-square rounded-md bg-white text-primary font-bold  p-0 h-auto w-fit hover:bg-white/90 cursor-pointer"
          >
            GO
          </Button>
        </div>

        <Next className="cursor-pointer w-12" />
        <Right className="cursor-pointer w-12" />
      </div>
    </div>
  );
}

import CodexVerticale from '@/assets/svgs/codex-verticale.svg';
import MICRamen from '@/assets/svgs/codex-ramen.svg';
import MangaScroll from '@/components/custom-ui/manga-scroll';
import { MenuIcon } from '@/components/custom-ui/menu-icon';
import { Button } from '@/components/ui/button';
import SimpleDynamicInput from '@/components/custom-ui/dynamic-input';
import Left from '@/assets/svgs/left.svg';
import Right from '@/assets/svgs/right.svg';
import Next from '@/assets/svgs/next.svg';
import Previous from '@/assets/svgs/previous.svg';

export function ChapterContentDesktop() {
  return (
    <div className="grid grid-cols-8 text-white grow gap-2">
      <div className="flex flex-col justify-around px-5">
        <CodexVerticale className="logo-class-name"></CodexVerticale>
        <MICRamen className="w-full"></MICRamen>
      </div>
      <div className="col-span-6 ">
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
      <div className="px-5  flex items-center flex-col gap-4 py-3 w-full my-auto">
        <MenuIcon className="cursor-pointer p-1.5 rounded-lg border-2 border-white w-12" />
        <p className="text-white font-bold font-caprasimo">CHAPTER</p>

        <div className=" grid grid-cols-2 gap-1">
          {Array.from({ length: 10 }, (_, i) => (
            <Button
              key={i}
              variant="empty"
              className="border aspect-square rounded-md bg-white text-primary font-caprasimo text-xl p-0 h-auto w-full hover:bg-white/90 cursor-pointer"
            >
              <svg className="block w-full h-auto invisible" viewBox="0 0 1 1" />
              <span className="absolute">{i}</span>
            </Button>
          ))}
        </div>

        <p className="text-white font-bold font-caprasimo">PAGE</p>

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
        <div className="flex flex-col gap-2 justify-around">
          <Right className="cursor-pointer w-12" />
          <Left className="cursor-pointer w-12" />
          <Next className="cursor-pointer w-12" />
          <Previous className="cursor-pointer w-12" />
        </div>
      </div>
    </div>
  );
}

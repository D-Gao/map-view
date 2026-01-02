import Shinbun from '@/assets/svgs/shinbun.svg';
import InfiniteCarousel from '../infinite-carousel';

export default function Edicola() {
  const images = [
    'https://micramenitalia.it/wp-content/uploads/2025/11/Edicola-1.jpg',
    'https://micramenitalia.it/wp-content/uploads/2025/11/Edicola-2.jpg',
    'https://micramenitalia.it/wp-content/uploads/2025/11/Edicola-3.jpg',
    'https://micramenitalia.it/wp-content/uploads/2025/11/Edicola-7.jpg',
    'https://micramenitalia.it/wp-content/uploads/2025/11/Edicola-9.jpg',
    'https://micramenitalia.it/wp-content/uploads/2025/11/Edicola-11.jpg',
  ];

  const mid = Math.ceil(images.length / 2);
  const firstHalf = images.slice(0, mid);
  const secondHalf = images.slice(mid);

  return (
    <section id="edicola" className="">
      <div className="flex gap-2">
        <h2 className=" font-caprasimo text-5xl md:text-7xl font-bold  text-verde-100 [-webkit-text-stroke:1px_black] text-shadow-medium">
          EDICOLA
        </h2>
        <Shinbun className="w-34 sm:w-52" />
      </div>

      <div className=" shadow-stripes border-t-15 border-b-15 border-verde-600 bg-arancio-300 py-12">
        <div className="gap-4 flex-col sm:flex hidden">
          <InfiniteCarousel images={images} />
        </div>
        <div className="flex sm:hidden gap-4 flex-col">
          <InfiniteCarousel images={firstHalf} />
          <InfiniteCarousel images={secondHalf} />
        </div>
      </div>
    </section>
  );
}

import { title } from 'process';
import { RamenCard } from './custom-ui/ramen-card';
import Image from 'next/image';
import InfiniteCarousel from './infinite-carousel';
import TrenoTitolo from '@/assets/svgs/treno-titolo.svg';
import Katan from '@/assets/svgs/katan.svg';
import GOTO from '@/assets/svgs/goto.svg';
import { DestinationButton } from './custom-ui/destination-button';
import { PressButton } from './custom-ui/press-button';
import ScrollButton from './custom-ui/scroll-button';

const ramenPosts = [
  {
    title: 'ミニチュア横丁',
    italianTitle: 'Strada in Miniatura',
    imageSrc: 'https://micramenitalia.it/wp-content/uploads/2025/12/Mic_Ramen-Alessandria-12.jpg',
  },

  {
    title: '夢森界',
    italianTitle: 'Foresta dei Sogni',
    imageSrc:
      'https://micramenitalia.it/wp-content/uploads/2025/11/Mic_Ramen-Portale-Foresta_dei_sogni.jpg',
  },
  {
    title: '終末の月台',
    italianTitle: 'Stazione di Cambio',
    imageSrc:
      'https://micramenitalia.it/wp-content/uploads/2025/11/Mic_Ramen-Portale-Binario_dell_eterna_attesa.jpg',
  },
  {
    title: '電脳夢都',
    italianTitle: 'Città Cyber-Onirica',
    imageSrc:
      'https://micramenitalia.it/wp-content/uploads/2025/11/Mic_Ramen-Portale-Citta_cyber_onirica.jpg',
  },
  {
    title: '風車の庭',
    italianTitle: 'Cortile dei Mulini',
    imageSrc:
      'https://micramenitalia.it/wp-content/uploads/2025/11/Mic_Ramen-Portale-Cortile_dei_mulini.jpg',
  },
  {
    title: '古灯屋',
    italianTitle: 'Stanza dei Ricordi',
    imageSrc:
      'https://micramenitalia.it/wp-content/uploads/2025/11/Mic_Ramen-Portale-Stanza_dei-ricordi.jpg',
  },
  {
    title: '星航列車',
    italianTitle: 'Viaggio Spaziale',
    imageSrc:
      'https://micramenitalia.it/wp-content/uploads/2025/11/Mic_Ramen-Portale-Treno_spaziale.jpg',
  },
  {
    title: '桜町通り',
    italianTitle: 'Anime Town',
    imageSrc:
      'https://micramenitalia.it/wp-content/uploads/2025/11/Mic_Ramen-Portale-Anime_town.jpg',
  },
];

export default function FirstSection() {
  return (
    <section id="first-section" className=" ">
      <div className="mx-auto relative ">
        <div className="relative h-full flex flex-row items-center justify-center bg-rosso-100">
          <div className=" absolute left-0 top-0 bottom-0 w-fit z-10">
            <Image
              src="/train-sfondo.png"
              alt="Train Sfondo"
              className=" z-10 h-full w-auto left-0"
              height={560}
              width={256}
            />

            <Image
              src="/train.png"
              alt="Train"
              className=" absolute top-2/6 z-10 shake"
              height={560}
              width={256}
            />

            <TrenoTitolo className=" absolute top-0 -translate-y-3/5 translate-x-2 z-10 " />

            <span className="absolute top-0 right-0 -translate-x-1/8 translate-y-1/2 ">
              <PressButton className=" italic font-extrabold text-white  py-6 sm:text-2xl  ">
                LEGGI
              </PressButton>
            </span>

            <Katan className=" w-2/5 absolute bottom-0 right-0 -translate-y-1/4 translate-x-1/2 z-10" />
          </div>

          <GOTO className="w-3xs absolute bottom-0 right-0 translate-y-8/9 z-0 " />

          <InfiniteCarousel autoSlide={true}>
            {[...ramenPosts].map((post, index) => (
              <RamenCard
                key={index}
                title={post.title}
                italianTitle={post.italianTitle}
                imageSrc={post.imageSrc}
              />
            ))}
          </InfiniteCarousel>
        </div>
        <div className=" flex justify-center items-center mt-6 mb-2">
          <div>
            <ScrollButton className="italic font-extrabold text-white mt-15 sm:mt-0">
              PRENOTA - DELIVERY - TAKEAWAY
            </ScrollButton>
          </div>
        </div>
      </div>
    </section>
  );
}

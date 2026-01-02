'use client';
import { DestinationButton } from '../custom-ui/destination-button';
import MappaTitolo from '@/assets/svgs/mappa-titolo.svg';
import Mappa from '@/assets/svgs/mappa.svg';
import Pin from '@/assets/svgs/pin.svg';

export default function Destination() {
  const destinations = [
    'BOLOGNA',
    'BERGAMO',
    'FIRENZE',
    'PARMA',
    'FIRENZE SUD',
    'MI P.TA ROMANA',
    'PISA',
    'FORLÌ',
    'DESIO',
    'GALLARATE',
    'TRIESTE',
    'VERONA',
    'BRESCIA',
    'VENEZIA MESTRE',
    'LA SPEZIA',
    'ROMA',
    'REGGIO EMILIA',
    'MODENA',
    'MI SEMPIONE',
    'BOLZANO',
  ];

  const pinPositions = [
    { left: 27, top: 39 },
    { left: 32, top: 37 },
    { left: 36, top: 37 },
    { left: 39, top: 38 },

    { left: 46, top: 31 },
    { left: 45, top: 39 },
    { left: 31, top: 40 },
    { left: 32, top: 38 },

    { left: 25, top: 47 },
    { left: 48, top: 27 },
    { left: 32, top: 38 },
    { left: 50, top: 38 },

    { left: 60, top: 34 },
    { left: 29, top: 53 },
    { left: 57, top: 37 },
    { left: 41, top: 48 },

    { left: 68, top: 35 },
    { left: 37, top: 57 },
    { left: 50, top: 38 },
    { left: 43, top: 50 },

    { left: 58, top: 40 },
    { left: 41, top: 62 },
    { left: 50, top: 52 },
    { left: 46, top: 50 },

    { left: 49, top: 61 },
    { left: 46.5, top: 61.5 },
    { left: 60.5, top: 84 },
  ];

  const handleMouseEnter = (index: number) => {
    const pin = document.querySelector(`[data-pin="${index}"]`) as HTMLElement;
    if (pin) {
      pin.style.transform = 'scale(5) ';
      pin.style.zIndex = '10';
    }
  };

  const handleMouseLeave = (index: number) => {
    const pin = document.querySelector(`[data-pin="${index}"]`) as HTMLElement;
    if (pin) {
      pin.style.transform = 'scale(1)';
      pin.style.zIndex = '0';
    }
  };

  return (
    <section id="destination" className="mt-2.5">
      <div className="mx-auto relative h-full">
        <div className="relative w-full h-dvh sm:h-full flex flex-col">
          <MappaTitolo className="w-2/3 h-auto lg:w-1/3  mb-0 sm:mb-10 shrink-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-4  px-4 py-2 grow min-h-0">
            <div
              id="destinations-list"
              className="p-2 grid grid-cols-2 grow gap-2 order-2 sm:order-1 px-4 overflow-y-auto sm:overflow-y-visible min-h-0"
            >
              {destinations.map((destination, index) => (
                <div
                  key={index}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={() => handleMouseLeave(index)}
                >
                  <DestinationButton>{destination}</DestinationButton>
                </div>
              ))}
            </div>
            <div
              id="map-container"
              className="relative flex justify-center items-start order-1 sm:order-2"
            >
              <div className="sticky flex top-0 lg:w-2/3 w-full mb-2  justify-center sm:justify-baseline items-center">
                <div className="relative w-2/3 sm:w-full">
                  <Mappa />
                  {pinPositions.map((position, index) => (
                    <div
                      key={index}
                      data-pin={index}
                      className="absolute transition-all duration-300 ease-in-out"
                      style={{
                        top: `${position.top}%`,
                        left: `${position.left}%`,

                        transformOrigin: 'bottom',
                      }}
                    >
                      <Pin className="h-3" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

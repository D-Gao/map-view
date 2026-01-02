import Image from 'next/image';
import Codex from '@/assets/svgs/codex.svg';
import MICRamen from '@/assets/svgs/codex-ramen.svg';
import Link from 'next/link';

export default function CodexPage() {
  return (
    <section className="flex flex-col grow flex-1">
      <header className="flex justify-center p-4 shrink-0">
        <Codex className="w-80" />
      </header>

      <div className="grid grid-cols-3 p-4 bg-red-900 gap-4 grow min-h-0 h-full items-center">
        {[1, 2, 3].map((num) => (
          <Link href="/codex/chapter-1" key={num} className="flex flex-col items-center min-h-0">
            <div className="grow flex flex-col items-center justify-center min-h-0 w-full max-w-72">
              <Image
                className="max-h-full w-auto max-w-full shadow-post object-contain"
                src={`https://micramenitalia.it/wp-content/uploads/2025/11/C${2}-cover-scaled.png`}
                alt={`codex chapter ${num}`}
                width={600}
                height={800}
              />

              <p className="text-4xl font-bold text-white mt-2 shrink-0">CHAPTER {num - 1}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="flex justify-center py-4 shrink-0">
        <MICRamen className="w-48" />
      </div>
    </section>
  );
}

// app/codex/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ChapterContentDesktop } from '@/components/page/chapter-content-desktop';
import { ChapterContentMobile } from '@/components/page/chapter-content-mobile';

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <section className=" grow h-full">
      <Suspense fallback={<div className="animate-pulse">Loading Chapter...</div>}>
        <ChapterContent params={params} />
      </Suspense>
    </section>
  );
}

async function ChapterContent({ params }: { params: Promise<{ slug: string }> }) {
  // Now we await inside the child component
  const { slug } = await params;

  // Validation Logic
  if (!slug.startsWith('chapter-')) {
    notFound();
  }

  const id = slug.replace('chapter-', '');

  return (
    <>
      <div className=" hidden md:block">
        <ChapterContentDesktop></ChapterContentDesktop>
      </div>

      <div className=" block md:hidden">
        <ChapterContentMobile></ChapterContentMobile>
      </div>
    </>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Cta from '@/components/Cta';
import art1 from '@/assets/optimized/art-1.webp';
import art2 from '@/assets/optimized/art-2.webp';
import art3 from '@/assets/optimized/art-3.webp';
import art4 from '@/assets/optimized/art-4.webp';
import art5 from '@/assets/optimized/art-5.webp';

gsap.registerPlugin(ScrollTrigger);

const artworks = [
  { image: art1, title: "Mama's Kitchen", artist: 'Amara Okafor', medium: 'Oil on canvas', year: 2024 },
  { image: art2, title: 'Lagos at Dusk', artist: 'Tunde Bello', medium: 'Acrylic', year: 2023 },
  { image: art3, title: 'Threads of Yesterday', artist: 'Ngozi Eze', medium: 'Textile', year: 2025 },
  { image: art4, title: 'The Last Ferry', artist: 'Chidi Obi', medium: 'Charcoal', year: 2022 },
  { image: art5, title: 'Harmattan Light', artist: 'Zainab Musa', medium: 'Watercolor', year: 2024 },
];

export default function WalkThroughWall() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return undefined;

    const ctx = gsap.context(() => {
      // Pin the section while the artwork track moves across the viewport.
      const horizontalTween = gsap.to(track, {
        x: () => -(track.scrollWidth - viewport.clientWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: true,
          start: 'top top',
          end: () => `+=${track.scrollWidth - viewport.clientWidth}`,
          invalidateOnRefresh: true,
        },
      });

      // Reveal each plaque as its artwork crosses the center of the viewport.
      gsap.utils.toArray('.artwork-plaque', section).forEach((plaque) => {
        const frame = plaque.previousElementSibling;
        gsap.fromTo(
          plaque,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              containerAnimation: horizontalTween,
              start: 'center center',
              end: 'left center',
              scrub: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-screen min-h-[620px] overflow-hidden bg-black text-white"
    >
      <div className="flex h-full flex-col">
        <header className="px-6 pt-10 lg:px-[13%] lg:pt-12">
          <p className="font-body text-xs font-semibold tracking-[0.2em] text-magenta">
            NOW SHOWING
          </p>
          <h2 className="mt-2 font-heading text-4xl font-light lg:text-6xl">
            Echoes of Home
          </h2>
        </header>

        <div ref={viewportRef} className="flex min-h-0 flex-1 items-center overflow-hidden">
          <div ref={trackRef} className="flex w-max items-center gap-8 px-8 lg:gap-16 lg:px-16">
            {artworks.map((artwork) => (
              <article key={artwork.title} className="w-[78vw] shrink-0 lg:w-[34vw]">
                <div className="artwork-frame aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white bg-neutral-900 lg:border-8">
                  <img
                    className="h-full w-full object-cover"
                    src={artwork.image}
                    alt={`${artwork.title} by ${artwork.artist}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="artwork-plaque mt-4">
                  <h3 className="font-heading text-xl lg:text-2xl">{artwork.title}</h3>
                  <p className="mt-1 font-body text-sm text-neutral-300">
                    {artwork.artist} · {artwork.medium} · {artwork.year}
                  </p>
                </div>
              </article>
            ))}

            <article className="w-[78vw] shrink-0 pr-8 lg:w-[34vw] lg:pr-16">
              <p className="font-body text-xs font-semibold tracking-[0.2em] text-magenta">
                PLAN YOUR VISIT
              </p>
              <h3 className="mt-3 font-heading text-3xl lg:text-5xl">Come see the stories.</h3>
              <dl className="mt-6 space-y-3 font-body text-sm text-neutral-300">
                <div>
                  <dt className="inline font-semibold text-white">Dates: </dt>
                  <dd className="inline">Nov 15, 2026 to Jan 20, 2027</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white">Location: </dt>
                  <dd className="inline">Main Hall, Groud floor</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white">Price: </dt>
                  <dd className="inline"> ₦3,000 adults, ₦1,500 students </dd>
                </div>
              </dl>
              <div className="mt-5">
                <Cta cta={'Book Ticket'} />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

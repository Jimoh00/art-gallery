import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import artist1 from '@/assets/optimized/artist-1.webp';
import artist2 from '@/assets/optimized/artist-2.webp';
import artist3 from '@/assets/optimized/artist-3.webp';
import artist4 from '@/assets/optimized/artist-4.webp';
import artist5 from '@/assets/optimized/artist-5.webp';
import artist6 from '@/assets/optimized/artist-6.webp';
import artist7 from '@/assets/optimized/artist-7.webp';

// Register ScrollTrigger before creating the reveal animation.
gsap.registerPlugin(ScrollTrigger);

const artists = [
  { image: artist3, name: 'Amara Okafor', style: 'Textile art', rank: 3, left: '12%', top: '28%' },
  { image: artist1, name: 'Kelechi Nwosu', style: 'Oil painting', rank: 1, left: '40%', top: '50%' },
  { image: artist5, name: 'Ife Adeyemi', style: 'Watercolor', rank: 5, left: '30%', top: '14%' },
  { image: artist2, name: 'Tunde Bello', style: 'Acrylic', rank: 2, left: '72%', top: '30%' },
  { image: artist4, name: 'Chidi Obi', style: 'Charcoal', rank: 4, left: '62%', top: '58%' },
  { image: artist6, name: 'Ngozi Eze', style: 'Digital art', rank: 6, left: '22%', top: '72%' },
  { image: artist7, name: 'Emeka Umeh', style: 'Sculpture', rank: 7, left: '86%', top: '76%' },
];

const rankLabels = {
  1: '1st',
  2: '2nd',
  3: '3rd',
  4: '4th',
  5: '5th',
  6: '6th',
  7: '7th',
};

const borderClasses = {
  1: 'border-[#d4af37]',
  2: 'border-[#c0c0c0]',
  3: 'border-[#cd7f32]',
  4: 'border-magenta',
  5: 'border-magenta',
  6: 'border-magenta',
  7: 'border-magenta',
};

const sizeClasses = {
  1: 'w-60 h-60 lg:w-[21rem] lg:h-[21rem]',
  2: 'w-52 h-52 lg:w-[19rem] lg:h-[19rem]',
  3: 'w-48 h-48 lg:w-[17rem] lg:h-[17rem]',
  4: 'w-44 h-44 lg:w-60 lg:h-60',
  5: 'w-36 h-36 lg:w-48 lg:h-48',
  6: 'w-36 h-36 lg:w-48 lg:h-48',
  7: 'w-36 h-36 lg:w-48 lg:h-48',
};

export default function ArtistsScatter() {
  const sectionRef = useRef(null);
  const mobileGridRef = useRef(null);
  const desktopScatterRef = useRef(null);
  const rankedArtists = [...artists].sort((a, b) => a.rank - b.rank);

  useEffect(() => {
    const section = sectionRef.current;
    const mobileGrid = mobileGridRef.current;
    const desktopScatter = desktopScatterRef.current;
    if (!section || !mobileGrid || !desktopScatter) return undefined;

    const mm = gsap.matchMedia();

    // Keep each responsive layout's reveal scoped to its own wrapper.
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        const circles = gsap.utils.toArray('.artist-circle', desktopScatter);
        gsap.from(circles, {
          scale: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          stagger: 0.15,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            once: true,
          },
        });
      });

      mm.add('(max-width: 1023px)', () => {
        const circles = gsap.utils.toArray('.artist-circle', mobileGrid);
        gsap.from(circles, {
          scale: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          stagger: 0.15,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            once: true,
          },
        });
      });
    }, section);

    // Revert media-query animations and the section context on unmount.
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-black px-6 py-16 text-white lg:px-16 lg:py-24">
      <header className="mb-8 px-[13%]">
        <p className="font-body text-xs font-semibold tracking-[0.2em] text-magenta">
          MEET THE ARTISTS
        </p>
        <h2 className="mt-2 font-heading text-4xl font-light lg:text-6xl">
          The artists behind the work
        </h2>
      </header>

      <div ref={mobileGridRef} className="-mx-2 grid grid-cols-2 gap-8 lg:hidden">
        {rankedArtists.map((artist) => (
          <div key={artist.name} className="flex flex-col items-center text-center">
            <div className="artist-circle flex flex-col items-center">
              <span
                className={`z-10 -mb-3 rounded-full border-2 bg-black px-2 py-1 font-body text-xs font-semibold text-white ${borderClasses[artist.rank]}`}
              >
                {rankLabels[artist.rank]}
              </span>
              <img
                src={artist.image}
                alt={artist.name}
                className={`h-36 w-36 rounded-full border-8 object-cover ${borderClasses[artist.rank]}`}
                loading="lazy"
                decoding="async"
              />
              <div className="mt-2 text-center">
                <p className="font-body text-sm font-medium">{artist.name}</p>
                <p className="font-body text-xs text-neutral-400">{artist.style}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        ref={desktopScatterRef}
        className="relative hidden h-[700px] w-full lg:-mx-8 lg:block lg:h-[800px] lg:w-[calc(100%+4rem)]"
      >
        <div
          aria-hidden="true"
          className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-neutral-700"
        />
        {artists.map((artist) => (
          <div
            key={artist.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: artist.left, top: artist.top }}
          >
            <div className={`artist-circle flex flex-col items-center ${sizeClasses[artist.rank]}`}>
              <span
                className={`z-10 -mb-3 rounded-full border-2 bg-black px-2 py-1 font-body text-xs font-semibold text-white ${borderClasses[artist.rank]}`}
              >
                {rankLabels[artist.rank]}
              </span>
              <img
                src={artist.image}
                alt={artist.name}
                className={`aspect-square w-full rounded-full border-8 object-cover ${borderClasses[artist.rank]}`}
                loading="lazy"
                decoding="async"
              />
              <div className="mt-2 text-center">
                <p className="font-body text-sm font-medium">{artist.name}</p>
                <p className="font-body text-xs text-neutral-400">{artist.style}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

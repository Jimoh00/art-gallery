import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import DotField from '../components/DotField'
import art1 from '@/assets/art-1.jpg'
import art2 from '@/assets/art-2.jpg'
import art3 from '@/assets/art-3.jpg'
import art4 from '@/assets/art-4.jpg'
import art5 from '@/assets/art-5.jpg'

gsap.registerPlugin(ScrollTrigger)

const pieces = [
  { image: art1, left: '3%', top: '5%', size: 'w-20 h-28 lg:w-28 lg:h-36', rotate: '-rotate-6', depth: 1 },
  { image: art2, left: '12%', top: '94%', size: 'w-16 h-16 lg:w-24 lg:h-24', rotate: 'rotate-6', depth: 0.4 },
  { image: art3, left: '34%', top: '0%', size: 'w-16 h-24 lg:w-24 lg:h-32', rotate: 'rotate-3', depth: 0.7 },
  { image: art4, left: '74%', top: '12%', size: 'w-20 h-20 lg:w-28 lg:h-28', rotate: 'rotate-6', depth: 1.1 },
  { image: art5, left: '85%', top: '94%', size: 'w-16 h-24 lg:w-24 lg:h-32', rotate: '-rotate-6', depth: 0.4 },
  { image: art2, left: '60%', top: '95%', size: 'w-16 h-16 lg:w-20 lg:h-20', rotate: '-rotate-3', depth: 0.3 },
]

export default function Newsletter() {
  const [subscribed, setSubscribed] = useState(false)
  const sectionRef = useRef(null)
  const clusterRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    let handleMouseMove

    const ctx = gsap.context(() => {
      // Move each outer piece at a different speed while scrolling.
      gsap.utils.toArray('.piece-outer', sectionRef.current).forEach((el) => {
        gsap.to(el, {
          y: -80 * el.dataset.depth,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })

      const innerPieces = gsap.utils.toArray('.piece-inner', sectionRef.current)

      // Move inner pieces gently with the cursor.
      handleMouseMove = (event) => {
        const bounds = section.getBoundingClientRect()
        const nx = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left - bounds.width / 2) / bounds.width))
        const ny = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top - bounds.height / 2) / bounds.height))

        innerPieces.forEach((el) => {
          gsap.to(el, {
            x: nx * 80 * el.dataset.depth,
            y: ny * 80 * el.dataset.depth,
            duration: 0.8,
            ease: 'power3.out',
            overwrite: 'auto',
          })
        })
      }

      section.addEventListener('mousemove', handleMouseMove)
    }, section)

    return () => {
      // Remove the cursor listener and revert all GSAP effects.
      section.removeEventListener('mousemove', handleMouseMove)
      ctx.revert()
    }
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    setSubscribed(true)
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-neutral-950"
    >
      <div className="absolute inset-0 z-0">
        <DotField
          gradientFrom="#5227FF"
          gradientTo="#FF9FFC"
          dotRadius={0.9}
          dotSpacing={40}
          cursorRadius={240}
          bulgeStrength={0.6}
          glowRadius={160}
          pattern="grid"
          glowColor="#ff6b3d"
          gradientAngle={135}
          twist={0}
          glowIntensity={0}
          baseOpacity={0.3}
          waveAmplitude={0}
          speed={0}
          interactive={false}
          holdToZoom
          intro
          lightMode={false}
        />
      </div>

      <div ref={clusterRef} className="relative h-[600px] w-full max-w-5xl">
        {pieces.map((piece, index) => (
          <div
            key={index}
            style={{ left: piece.left, top: piece.top }}
            className="piece-outer absolute z-0"
            data-depth={piece.depth}
          >
            <div className="piece-inner" data-depth={piece.depth}>
              <img
                src={piece.image}
                alt=""
                className={`${piece.size} ${piece.rotate} rounded-2xl border-4 border-white/90 object-cover opacity-60 shadow-2xl`}
              />
            </div>
          </div>
        ))}

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-magenta">
            STAY IN THE LOOP
          </p>
          <h1 className="mt-2 font-heading text-4xl text-white lg:text-6xl">
            One Story, Every Sunday
          </h1>
          <p className="mt-4 max-w-md font-body leading-8 text-neutral-400">
            Get a new artwork and the story behind it in your inbox, plus first
            access to exhibitions and events.
          </p>

          {subscribed ? (
            <p className="mt-8 font-heading text-2xl text-white">
              You&apos;re on the list. Your first story is on its way.
            </p>
          ) : (
            <div className="mt-8 w-full max-w-md">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  aria-label="Your email address"
                  className="flex-1 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-magenta"
                />
                <button
                  type="submit"
                  className="rounded-full bg-magenta px-6 py-3 text-white"
                >
                  Subscribe
                </button>
              </form>
              <p className="mt-3 text-xs text-neutral-500">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

import DotField from '../components/DotField';
import BounceCards from '@/components/BounceCards';
import Cta from '@/components/Cta';
import art1 from '@/assets/optimized/art-1.webp'
import art2 from '@/assets/optimized/art-2.webp'
import art3 from '@/assets/optimized/art-3.webp'
import art4 from '@/assets/optimized/art-4.webp'
import art5 from '@/assets/optimized/art-5.webp'
import art6 from '@/assets/optimized/art-6.webp'

const images = [art1, art2, art3, art4, art5, art6]

export default function Home () {
    return (
        <section className='relative h-screen w-screen'>
            <div className='relative w-screen h-screen'>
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
                    sparkle
                    interactive={false}
                    holdToZoom
                    intro
                    lightMode={false}
                    
                />
            </div>

            <div className='absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center '>
                <h1 className="text-4xl lg:text-6xl text-center tracking-wide lg:leading-18 text-white font-light font-heading">
                    Every piece has a story, <br /> come and hear it
                </h1>

                <BounceCards
                    images={images}
                    containerWidth={1000}
                    containerHeight={320}
                    cardSize={200}
                    spread={85}
                    rotation={10}
                    arc={0}
                    pushDistance={160}
                    hoverScale={1.06}
                    bounciness={0.6}
                    animationDelay={0.5}
                    animationStagger={0.06}
                    borderWidth={5}
                    borderColor="#ffffff"
                    radius={25}
                    shadow
                    enableHover
                />

                <p className="font-body text-gray-300 leading-8 text-center w-1/2 mb-12">
                    Explore handcrafted pieces made with care, each one carrying its own meaning, 
                    inspiration, and the artist's journey, waiting to be discovered and shared with you today.
                </p>

                <Cta cta={"Explore the gallery"} />
            </div>
        </section>
    )
}
import TiltedCard, { TiltedCardLayer } from "@/components/TiltedCard"
import Cta from '@/components/Cta'
import art1 from '@/assets/optimized/art-1.webp'
import event2 from '@/assets/event-2.jpg'
import event3 from '@/assets/event-3.jpg'

const events = [
    {
        id: 1,
        imageSrc: art1,
        content: (
            <div className="relative h-105">
                <p>
                    A relaxed beginner painting night in the studio. 
                    An artist guides you step by step, all materials 
                    are included, and you take your finished painting home.
                </p>

                <div className="mt-12 absolute bottom-10 left-0 right-0">
                    <div className="flex items-center justify-between mb-4">
                        <p className="font-heading">Fri, Dec 12, 2026 - 6pm ● 8 spots left</p>

                        <p className="font-heading text-xl">₦15,000</p>
                    </div>
                    <Cta cta={"Book Now"} />
                </div>
            </div> 
        ),
        title: "Sunset over Lagos"
    },
    {
        id: 2,
        imageSrc: event2,
        content: (
            <div className="relative h-105">
                <p>
                    Amara Okafor walks you through the pieces in Echoes 
                    of Home and shares the story behind each one. Stay 
                    after for a Q&A and meet the artist in person.
                </p>

                <div className="mt-12 absolute bottom-10 left-0 right-0">
                    <div className="flex items-center justify-between mb-4">
                        <p className="font-heading">Sat, Dec 6, 2026 - 5pm ● 40 spots left</p>

                        <p className="font-heading text-xl">₦2,000</p>
                    </div>
                    <Cta cta={"Book Now"} />
                </div>
            </div> 
        ),
        title: 'Behind the Canvas'
    },
    {
        id: 3,
        imageSrc: event3,
        content: (
            <div className="relative h-105">
                <p>
                    Get a first look at our next exhibition before the public.
                     Meet the artists, enjoy music and drinks, and get the first chance to buy pieces.
                </p>

                <div className="mt-12 absolute bottom-10 left-0 right-0">
                    <div className="flex items-center justify-between mb-4">
                        <p className="font-heading">Thu, Jan 8, 2027 - 7pm ● 25 spots left</p>

                        <p className="font-heading text-xl">₦10,000</p>
                    </div>
                    <Cta cta={"Book Now"} />
                </div>
            </div> 
        ),
        title: 'Opening Night'
    }
]

export default function Upcoming() {
    return (
        <section className='h-[90vh] min-h-157.5 w-screen flex flex-col'>
            <header className="px-6 pt-10 lg:px-[13%] lg:pt-18">
                <p className="text-xs uppercase text-magenta tracking-[0.2em]">join us</p>
                <h1 className="font-heading font-light text-4xl lg:text-6xl mt-2">Step Into the Studio</h1>
            </header>

            <div className="flex items-center justify-center flex-1 mt-4">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 w-max">
                    {events.map((event) => (
                        <TiltedCard
                            imageSrc={event.imageSrc}
                            altText="Sunset clouds"
                            captionText={event.title}
                            containerHeight="420px"
                            containerWidth="420px"
                            imageHeight="420px"
                            imageWidth="420px"
                            rotateAmplitude={0}
                            scaleOnHover={1.05}
                            glare={0.5}
                            shadow={0.5}
                            backContent={<p className="p-6">{event.content}</p>}
                        >
                            <TiltedCardLayer depth={30}>
                                <h3 style={{ position: 'absolute', left: 20, bottom: 16, color: '#fff', fontSize: '24px' }}>{event.title}</h3>
                            </TiltedCardLayer>
                        </TiltedCard>
                    ))}
                </div>
            </div>
        </section>
    )
}
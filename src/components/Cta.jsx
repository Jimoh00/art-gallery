export default function Cta({ cta }) {
    return (
        <button className={`py-3 px-8 rounded-4xl text-white bg-magenta cursor-pointer w-fit`}>
            {cta}
        </button>
    )
}
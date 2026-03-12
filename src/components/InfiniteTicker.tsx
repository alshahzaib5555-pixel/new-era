
export default function InfiniteTicker() {
    const items = ["CRYPTO EXECUTIVE", "STRATEGIC PARTNERSHIPS", "MARKET ANALYSIS", "VISIONARY LEADERSHIP", "BLOCKCHAIN ARCHITECT"];

    return (
        <div className="relative w-full overflow-hidden bg-[var(--gold)] py-4 -rotate-1 transform -mx-2 z-40">
            <div className="flex whitespace-nowrap animate-infinite-scroll">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center">
                        {items.map((item, index) => (
                            <span key={index} className="flex items-center text-black font-black text-2xl md:text-3xl tracking-tighter mx-8">
                                {item}
                                <span className="mx-8">★</span>
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

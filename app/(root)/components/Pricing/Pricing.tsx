import { pricingData } from "./Pricing.data"

export const Pricing = () => {
    return (
        <section className="py-24 bg-linear-to-b from-purple-700/10 to-purple-900" id="pricing">
            <div className="container mx-auto max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold">
                        Choose your plan
                    </h2>
                    <p className="text-xl text-slate-200 max-w-2xl mx-auto">Start free, upgrade anytime</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {pricingData.map((plan, index) => (
                        <div key={index}></div>
                    ))}
                </div>

            </div>
        </section>
    )
}

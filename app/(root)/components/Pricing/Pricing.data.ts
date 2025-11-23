interface IPricingData {

    name: string;
    price: string;
    description: string;
    features: string[];
    buttonText: string;
    popular: boolean;

}

export const pricingData: IPricingData[] = [
    {
        name: "Free",
        price: "0",
        description: "For personal use",
        features: [
            "10 questions per day",
            "100 questions per month",
            "1000 questions per year",
            "10000 questions per lifetime",
            "100000 questions per lifetime",
            "1000000 questions per lifetime",
            "10000000 questions per lifetime",
            "100000000 questions per lifetime",
            "1000000000 questions per lifetime",
        ],
        buttonText: "Start Free",
        popular: false,
    },
    {
        name: "Pro",
        price: "29",
        description: "For professional use",
        features: [
            "Unlimited questions",
            "Unlimited feedback",
            "Unlimited practice",
            "Unlimited improvement",
            "Unlimited success",
        ],
        buttonText: "Start Pro",
        popular: true,
    }
]

export interface Product {
    id: string;
    name: string;
    subName: string;
    price: string;
    description: string;
    folderPath: string;
    totalFrames: number;
    themeColor: string;
    gradient: string;
    features: string[];
    stats: { label: string; val: string }[];
    section1: { title: string; subtitle: string };
    section2: { title: string; subtitle: string };
    section3: { title: string; subtitle: string };
    section4: { title: string; subtitle: string };
    detailsSection: {
        title: string;
        description: string;
        imageAlt: string;
    };
    freshnessSection: {
        title: string;
        description: string;
    };
    buyNowSection: {
        price: string;
        unit: string;
        processingParams: string[];
        deliveryPromise: string;
        returnPolicy: string;
    };
}

export const products: Product[] = [
    {
        id: "cream-onion",
        name: "CREAM & ONION",
        subName: "THE SMOOTH CRUNCH",
        price: "₹20",
        description: "A symphony of rich cream and zesty onion, perfecly balanced for the ultimate snacking experience.",
        folderPath: "/images/cream_onion_1080p",
        totalFrames: 200,
        themeColor: "#4ade80", // green-400 equivalent approx
        gradient: "linear-gradient(135deg, #ecfccb 0%, #ffffff 100%)", // Lime to white
        features: ["Hand-picked Potatoes", "Zero Trans Fat", "Farm Fresh Onions"],
        stats: [
            { label: "Crunch Level", val: "9/10" },
            { label: "Spice", val: "Mild" },
            { label: "Net Wt", val: "50g" },
        ],
        section1: {
            title: "CRUNCH PERFECTED",
            subtitle: "Precision-sliced potatoes meet rapid-fire zest.",
        },
        section2: {
            title: "CREAM MEETS ZEST",
            subtitle: "A smooth operator with a tangy twist.",
        },
        section3: {
            title: "ZERO COMPROMISE",
            subtitle: "No artificial nonsense. Just pure flavor.",
        },
        section4: {
            title: "THE BALAJI STANDARD",
            subtitle: "Decades of trust in every bite.",
        },
        detailsSection: {
            title: "Flavor Profile",
            description: "Our Cream & Onion flavor starts with premium potatoes, sliced to the perfect thickness. We then dust them with a proprietary blend of sour cream solids and dehydrated onion for a taste that lingers pleasantly.",
            imageAlt: "Cream and Onion Chips Detail",
        },
        freshnessSection: {
            title: "Locked-in Freshness",
            description: "Nitrogen flushed packaging ensures that the first chip is as crunchy as the last. Experience the farm-to-pack difference.",
        },
        buyNowSection: {
            price: "₹20",
            unit: "Per Pack",
            processingParams: ["Ready to Ship", "In Stock"],
            deliveryPromise: "Standard Delivery: 2-3 Days",
            returnPolicy: "No Returns on Food Items",
        },
    },
];

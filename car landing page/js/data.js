// =====================================================
// CARS DATA
// =====================================================
const carsData = [
    {
        id: 1,
        name: "Luxe M7 Pro",
        type: "sedan",
        price: 95000,
        image: "assets/images/car-1.jpg",
        description: "Experience pure performance and elegance",
        engine: "3.0L Turbo",
        power: "382 HP",
        acceleration: "4.5s",
        topSpeed: 250,
        fuelType: "Hybrid",
        transmission: "Automatic",
        seating: 5,
        colors: ["white", "black", "silver", "cyan", "red"],
        features: ["360° Camera", "Adaptive Cruise Control", "Sunroof", "Premium Sound System"]
    },
    {
        id: 2,
        name: "Luxe X9 Elite",
        type: "suv",
        price: 125000,
        image: "assets/images/car-2.jpg",
        description: "Commanding presence with supreme comfort",
        engine: "4.0L V8",
        power: 462,
        acceleration: "5.2s",
        topSpeed: 240,
        fuelType: "Petrol",
        transmission: "Automatic",
        seating: 7,
        colors: ["black", "silver", "white", "bronze"],
        features: ["All-Wheel Drive", "Air Suspension", "Panoramic Roof", "Massage Seats"]
    },
    {
        id: 3,
        name: "Luxe GT Turbo",
        type: "coupe",
        price: 155000,
        image: "assets/images/car-3.jpg",
        description: "Raw power meets refined aesthetics",
        engine: "2.9L Twin Turbo",
        power: 503,
        acceleration: "3.8s",
        topSpeed: 280,
        fuelType: "Petrol",
        transmission: "Manual/Automatic",
        seating: 2,
        colors: ["red", "yellow", "black", "white"],
        features: ["Sports Exhaust", "Carbon Fiber", "Track Mode", "Launch Control"]
    },
    {
        id: 4,
        name: "Luxe RS Navigator",
        type: "sport",
        price: 185000,
        image: "assets/images/car-4.jpg",
        description: "Precision engineering for thrill seekers",
        engine: "4.5L V12",
        power: 612,
        acceleration: "3.2s",
        topSpeed: 310,
        fuelType: "Petrol",
        transmission: "Automatic",
        seating: 2,
        colors: ["black", "silver", "red", "white"],
        features: ["Active Aerodynamics", "Ceramic Brakes", "Driver Assist", "Telemetry"]
    },
    {
        id: 5,
        name: "Luxe Eco Hybrid",
        type: "sedan",
        price: 65000,
        image: "assets/images/car-5.jpg",
        description: "Sustainability meets sophistication",
        engine: "2.0L Hybrid",
        power: 256,
        acceleration: "7.5s",
        topSpeed: 200,
        fuelType: "Hybrid",
        transmission: "Automatic",
        seating: 5,
        colors: ["white", "silver", "blue", "black"],
        features: ["Regenerative Braking", "Solar Roof", "EV Mode", "Smart Climate"]
    },
    {
        id: 6,
        name: "Luxe Venture SUV",
        type: "suv",
        price: 98000,
        image: "assets/images/car-6.jpg",
        description: "Adventure with absolute confidence",
        engine: "2.7L EcoBoost",
        power: 338,
        acceleration: "6.2s",
        topSpeed: 220,
        fuelType: "Petrol",
        transmission: "Automatic",
        seating: 6,
        colors: ["black", "white", "gray", "green"],
        features: ["All-Terrain", "Wireless Charging", "Night Vision", "Smart Suspension"]
    }
];

// =====================================================
// SPECIFICATIONS DATA
// =====================================================
const specificationsData = {
    1: {
        exterior: {
            length: "4850 mm",
            width: "1900 mm",
            height: "1475 mm",
            wheelbase: "2900 mm",
            groundClearance: "135 mm",
            curb_weight: "1650 kg"
        },
        performance: {
            zeroToHundred: "4.5 seconds",
            topSpeed: "250 km/h",
            ninetyToOneSixty: "9.8s",
            quarterMile: "12.5s",
            braking100: "34.2 m"
        },
        efficiency: {
            city_mileage: "14.5 km/l",
            highway_mileage: "18.2 km/l",
            combined: "16.1 km/l",
            fuel_tank: "70 liters"
        },
        emissions: {
            co2: "165 g/km",
            euro: "Euro 6"
        }
    }
};

// =====================================================
// COLORS DATA
// =====================================================
const colorsData = {
    white: {
        hex: "#FFFFFF",
        name: "Pearl White",
        price: 0
    },
    black: {
        hex: "#000000",
        name: "Obsidian Black",
        price: 2000
    },
    silver: {
        hex: "#C0C0C0",
        name: "Sterling Silver",
        price: 1500
    },
    cyan: {
        hex: "#00D4FF",
        name: "Cyan Blue",
        price: 3000
    },
    red: {
        hex: "#E31937",
        name: "Racing Red",
        price: 2500
    },
    blue: {
        hex: "#0066CC",
        name: "Midnight Blue",
        price: 2000
    },
    gray: {
        hex: "#808080",
        name: "Graphite Gray",
        price: 1500
    },
    green: {
        hex: "#2F8F00",
        name: "Forest Green",
        price: 3000
    },
    bronze: {
        hex: "#CD7F32",
        name: "Bronze",
        price: 2500
    },
    yellow: {
        hex: "#FFD700",
        name: "Gold Yellow",
        price: 3000
    }
};

// =====================================================
// INTERIOR OPTIONS
// =====================================================
const interiorOptions = [
    {
        id: "leather_black",
        name: "Black Leather",
        price: 5000,
        description: "Premium black leather with contrast stitching"
    },
    {
        id: "leather_tan",
        name: "Tan Leather",
        price: 5000,
        description: "Warm tan leather for a classic look"
    },
    {
        id: "alcantara",
        name: "Alcantara",
        price: 8000,
        description: "Luxurious suede-like material"
    },
    {
        id: "fabric_gray",
        name: "Gray Fabric",
        price: 2000,
        description: "Comfort-focused fabric seating"
    },
    {
        id: "vegan_leather",
        name: "Vegan Leather",
        price: 4500,
        description: "Eco-friendly synthetic leather"
    }
];

// =====================================================
// WHEEL OPTIONS
// =====================================================
const wheelOptions = [
    {
        id: "wheel_18",
        name: "18\" Sport",
        size: "18 inch",
        price: 0,
        description: "Standard sport alloys"
    },
    {
        id: "wheel_19",
        name: "19\" Performance",
        size: "19 inch",
        price: 2000,
        description: "Enhanced handling"
    },
    {
        id: "wheel_20",
        name: "20\" Premium",
        size: "20 inch",
        price: 4000,
        description: "Premium forged alloys"
    },
    {
        id: "wheel_21",
        name: "21\" Executive",
        size: "21 inch",
        price: 6000,
        description: "Exclusive design wheels"
    },
    {
        id: "wheel_22",
        name: "22\" Luxury",
        size: "22 inch",
        price: 8000,
        description: "Ultra-premium finish"
    }
];

// =====================================================
// ADD-ONS & PACKAGES
// =====================================================
const addOnsData = [
    {
        id: "package_safety",
        name: "Safety Plus",
        price: 8000,
        description: "Advanced safety features",
        items: [
            "360° Camera System",
            "Blind Spot Detection",
            "Automatic Emergency Braking",
            "Adaptive Cruise Control"
        ]
    },
    {
        id: "package_comfort",
        name: "Comfort Package",
        price: 12000,
        description: "Premium comfort upgrades",
        items: [
            "Heated Seats",
            "Massage Function",
            "Air Suspension",
            "Ambient Lighting"
        ]
    },
    {
        id: "package_tech",
        name: "Tech Pro",
        price: 15000,
        description: "Latest technology",
        items: [
            "Wireless Charging",
            "Head-Up Display",
            "AI Assistant",
            "Connected Services"
        ]
    },
    {
        id: "package_performance",
        name: "Performance Upgrade",
        price: 20000,
        description: "Enhanced performance",
        items: [
            "Sport Exhaust",
            "Lowered Suspension",
            "Upgraded Brakes",
            "Performance Tuning"
        ]
    },
    {
        id: "package_premium",
        name: "Premium Ultimate",
        price: 35000,
        description: "All premium features",
        items: [
            "All Safety Features",
            "All Comfort Features",
            "All Tech Features",
            "Exclusive Paint"
        ]
    }
];

// =====================================================
// ENGINE OPTIONS
// =====================================================
const engineOptions = [
    {
        id: "engine_eco",
        name: "2.0L Eco Hybrid",
        power: 256,
        torque: 420,
        fuelType: "Hybrid",
        price: 0
    },
    {
        id: "engine_standard",
        name: "3.0L Turbo",
        power: 382,
        torque: 520,
        fuelType: "Petrol",
        price: 5000
    },
    {
        id: "engine_sport",
        name: "3.5L Twin-Turbo",
        power: 450,
        torque: 600,
        fuelType: "Petrol",
        price: 12000
    },
    {
        id: "engine_performance",
        name: "4.0L V8",
        power: 550,
        torque: 750,
        fuelType: "Petrol",
        price: 25000
    }
];

// =====================================================
// DEALERS DATA
// =====================================================
const dealersData = [
    {
        id: 1,
        name: "Manhattan Luxe Motors",
        type: "showroom",
        city: "New York",
        address: "123 Fifth Avenue, Manhattan, New York",
        phone: "+1-212-555-0101",
        email: "manhattan@luxemotors.com",
        hours: "10 AM - 8 PM",
        latitude: 40.7580,
        longitude: -73.9855,
        distance: "0 km"
    },
    {
        id: 2,
        name: "Beverly Hills Service Center",
        type: "service",
        city: "Los Angeles",
        address: "456 Sunset Boulevard, Beverly Hills, California",
        phone: "+1-310-555-0202",
        email: "beverlyhills@luxemotors.com",
        hours: "9 AM - 7 PM",
        latitude: 34.0731,
        longitude: -118.4055,
        distance: "2100 km"
    },
    {
        id: 3,
        name: "Chicago Lakefront Luxe",
        type: "both",
        city: "Chicago",
        address: "789 Michigan Avenue, Chicago, Illinois",
        phone: "+1-312-555-0303",
        email: "chicago@luxemotors.com",
        hours: "10 AM - 9 PM",
        latitude: 41.8819,
        longitude: -87.6278,
        distance: "1200 km"
    },
    {
        id: 4,
        name: "Miami Luxury Motors",
        type: "showroom",
        city: "Miami",
        address: "321 Biscayne Boulevard, Miami, Florida",
        phone: "+1-305-555-0404",
        email: "miami@luxemotors.com",
        hours: "11 AM - 8 PM",
        latitude: 25.7907,
        longitude: -80.1913,
        distance: "1900 km"
    },
    {
        id: 5,
        name: "San Francisco Tech Hub",
        type: "both",
        city: "San Francisco",
        address: "987 Market Street, San Francisco, California",
        phone: "+1-415-555-0505",
        email: "sf@luxemotors.com",
        hours: "10 AM - 7 PM",
        latitude: 37.7749,
        longitude: -122.4194,
        distance: "2500 km"
    },
    {
        id: 6,
        name: "Boston Heritage Motors",
        type: "service",
        city: "Boston",
        address: "654 Newbury Street, Boston, Massachusetts",
        phone: "+1-617-555-0606",
        email: "boston@luxemotors.com",
        hours: "9 AM - 6 PM",
        latitude: 42.3601,
        longitude: -71.0589,
        distance: "350 km"
    },
    {
        id: 7,
        name: "Seattle Modern Motors",
        type: "showroom",
        city: "Seattle",
        address: "111 Pike Place, Seattle, Washington",
        phone: "+1-206-555-0707",
        email: "seattle@luxemotors.com",
        hours: "10 AM - 7 PM",
        latitude: 47.6062,
        longitude: -122.3321,
        distance: "2800 km"
    },
    {
        id: 8,
        name: "Dubai Grand Showroom",
        type: "both",
        city: "Dubai",
        address: "Downtown Dubai, UAE",
        phone: "+971-4-555-0808",
        email: "dubai@luxemotors.com",
        hours: "10 AM - 10 PM",
        latitude: 25.2048,
        longitude: 55.2708,
        distance: "8000 km"
    }
];

// =====================================================
// TESTIMONIALS
// =====================================================
const testimonialsData = [
    {
        name: "John Smith",
        title: "CEO, Tech Innovations",
        rating: 5,
        comment: "The M7 Pro is an absolute masterpiece. The quality and performance exceed all expectations!",
        image: "assets/images/testimonial-1.jpg"
    },
    {
        name: "Sarah Johnson",
        title: "Entrepreneur",
        rating: 5,
        comment: "Best investment I've made. The comfort and luxury are unparalleled.",
        image: "assets/images/testimonial-2.jpg"
    },
    {
        name: "Michael Chen",
        title: "Business Executive",
        rating: 5,
        comment: "The service and support from Luxe Motors has been outstanding!",
        image: "assets/images/testimonial-3.jpg"
    }
];

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

// Get car by ID
function getCarById(id) {
    return carsData.find(car => car.id === id);
}

// Get cars by type
function getCarsByType(type) {
    if (type === 'all') return carsData;
    return carsData.filter(car => car.type === type);
}

// Format price to currency
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

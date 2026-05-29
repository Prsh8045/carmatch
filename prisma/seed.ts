import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const cars = [
  {
    name: "Maruti Swift",
    brand: "Maruti",
    model: "Swift",
    year: 2024,
    price: 650000,
    fuelType: "Petrol",
    seats: 5,
    mileage: 24.8,
    safetyRating: 3,
    bodyType: "Hatchback",
    imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop",
    features: JSON.stringify(["Apple CarPlay", "ABS", "Dual Airbags"]),
  },
  {
    name: "Hyundai Creta",
    brand: "Hyundai",
    model: "Creta",
    year: 2024,
    price: 1150000,
    fuelType: "Diesel",
    seats: 5,
    mileage: 18.4,
    safetyRating: 5,
    bodyType: "SUV",
    imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop",
    features: JSON.stringify(["Sunroof", "ADAS", "Ventilated Seats", "6 Airbags"]),
  },
  {
    name: "Tata Nexon EV",
    brand: "Tata",
    model: "Nexon EV",
    year: 2024,
    price: 1450000,
    fuelType: "Electric",
    seats: 5,
    mileage: 0,
    safetyRating: 5,
    bodyType: "SUV",
    imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938ca?w=600&h=400&fit=crop",
    features: JSON.stringify(["Fast Charge", "Connected Car", "Regenerative Braking"]),
  },
  {
    name: "Honda City",
    brand: "Honda",
    model: "City",
    year: 2024,
    price: 1250000,
    fuelType: "Petrol",
    seats: 5,
    mileage: 17.8,
    safetyRating: 4,
    bodyType: "Sedan",
    imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop",
    features: JSON.stringify(["Honda Sensing", "Leather Seats", "Sunroof"]),
  },
  {
    name: "Toyota Innova Crysta",
    brand: "Toyota",
    model: "Innova Crysta",
    year: 2024,
    price: 1950000,
    fuelType: "Diesel",
    seats: 7,
    mileage: 14.1,
    safetyRating: 4,
    bodyType: "MUV",
    imageUrl: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop",
    features: JSON.stringify(["Captain Seats", "Rear AC", "Toyota Safety Sense"]),
  },
  {
    name: "Mahindra XUV700",
    brand: "Mahindra",
    model: "XUV700",
    year: 2024,
    price: 1550000,
    fuelType: "Diesel",
    seats: 7,
    mileage: 16.0,
    safetyRating: 5,
    bodyType: "SUV",
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
    features: JSON.stringify(["ADAS Level 2", "Panoramic Sunroof", "Alexa Built-in"]),
  },
  {
    name: "Kia Seltos",
    brand: "Kia",
    model: "Seltos",
    year: 2024,
    price: 1200000,
    fuelType: "Petrol",
    seats: 5,
    mileage: 16.8,
    safetyRating: 4,
    bodyType: "SUV",
    imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
    features: JSON.stringify(["Bose Audio", "Ventilated Seats", "Wireless Charging"]),
  },
  {
    name: "MG Hector",
    brand: "MG",
    model: "Hector",
    year: 2024,
    price: 1550000,
    fuelType: "Petrol",
    seats: 5,
    mileage: 14.0,
    safetyRating: 4,
    bodyType: "SUV",
    imageUrl: "https://images.unsplash.com/photo-1583121274602-3e2820cff54b?w=600&h=400&fit=crop",
    features: JSON.stringify(["Large Touchscreen", "Panoramic Sunroof", "360 Camera"]),
  },
  {
    name: "Maruti Ertiga",
    brand: "Maruti",
    model: "Ertiga",
    year: 2024,
    price: 950000,
    fuelType: "CNG",
    seats: 7,
    mileage: 26.1,
    safetyRating: 3,
    bodyType: "MUV",
    imageUrl: "https://images.unsplash.com/photo-1553440568-bcf714ec5f1d?w=600&h=400&fit=crop",
    features: JSON.stringify(["Factory CNG", "Smart Hybrid", "Rear AC"]),
  },
  {
    name: "Tata Punch",
    brand: "Tata",
    model: "Punch",
    year: 2024,
    price: 750000,
    fuelType: "Petrol",
    seats: 5,
    mileage: 20.1,
    safetyRating: 5,
    bodyType: "SUV",
    imageUrl: "https://images.unsplash.com/photo-1619767886555-ef069449373e?w=600&h=400&fit=crop",
    features: JSON.stringify(["5-Star NCAP", "Traction Control", "Rain Sensing Wipers"]),
  },
  {
    name: "Hyundai Verna",
    brand: "Hyundai",
    model: "Verna",
    year: 2024,
    price: 1100000,
    fuelType: "Petrol",
    seats: 5,
    mileage: 18.6,
    safetyRating: 4,
    bodyType: "Sedan",
    imageUrl: "https://images.unsplash.com/photo-1621007947412-a97625d81e48?w=600&h=400&fit=crop",
    features: JSON.stringify(["Level 2 ADAS", "Digital Cluster", "Ambient Lighting"]),
  },
  {
    name: "BYD Atto 3",
    brand: "BYD",
    model: "Atto 3",
    year: 2024,
    price: 3400000,
    fuelType: "Electric",
    seats: 5,
    mileage: 0,
    safetyRating: 5,
    bodyType: "SUV",
    imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&h=400&fit=crop",
    features: JSON.stringify(["Blade Battery", "V2L", "Rotating Screen"]),
  },
];

const reviews = [
  { carName: "Maruti Swift", userName: "Rahul K.", rating: 4, comment: "Great city car, easy to park and fuel efficient." },
  { carName: "Hyundai Creta", userName: "Priya S.", rating: 5, comment: "Premium feel and comfortable for long drives." },
  { carName: "Tata Nexon EV", userName: "Amit D.", rating: 5, comment: "Low running cost, perfect for daily commute." },
  { carName: "Honda City", userName: "Neha M.", rating: 4, comment: "Refined engine and spacious rear seat." },
  { carName: "Toyota Innova Crysta", userName: "Vikram P.", rating: 5, comment: "Best family car for highway trips." },
  { carName: "Mahindra XUV700", userName: "Sanjay R.", rating: 5, comment: "Feature-packed and drives like a sedan." },
  { carName: "Kia Seltos", userName: "Anita L.", rating: 4, comment: "Stylish design, good value for money." },
  { carName: "MG Hector", userName: "Karan B.", rating: 4, comment: "Huge screen and connected features impress." },
  { carName: "Maruti Ertiga", userName: "Deepa T.", rating: 4, comment: "Affordable 7-seater with low CNG costs." },
  { carName: "Tata Punch", userName: "Rohit G.", rating: 5, comment: "Safety and ground clearance at this price is unbeatable." },
];

async function main() {
  await prisma.review.deleteMany();
  await prisma.shortlist.deleteMany();
  await prisma.car.deleteMany();

  for (const car of cars) {
    const created = await prisma.car.create({ data: car });
    const carReviews = reviews.filter((r) => r.carName === car.name);
    for (const r of carReviews) {
      await prisma.review.create({
        data: {
          carId: created.id,
          userName: r.userName,
          rating: r.rating,
          comment: r.comment,
        },
      });
    }
  }

  console.log(`Seeded ${cars.length} cars with reviews.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

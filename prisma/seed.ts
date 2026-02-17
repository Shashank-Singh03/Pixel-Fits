import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const products = [
  {
    name: "Royal Blue Kurta with Churidar",
    category: "Men",
    price: 2999,
    imageUrl: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
    description: "Traditional Indian kurta with modern fit and contemporary design",
    tags: JSON.stringify(["kurta", "traditional", "formal"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Bangalore", "Hyderabad"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium", "Tall"]),
    evergreen: true,
  },
  {
    name: "White Cotton Kurta",
    category: "Men",
    price: 1999,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    description: "Crisp white cotton kurta perfect for summer and formal occasions",
    tags: JSON.stringify(["kurta", "cotton", "summer"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Pune", "Chennai"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium", "Tall"]),
    evergreen: false,
  },
  {
    name: "Black Nehru Jacket",
    category: "Men",
    price: 8999,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    description: "Elegant black Nehru jacket for a sophisticated look",
    tags: JSON.stringify(["jacket", "formal", "western"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Bangalore"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium", "Tall"]),
    evergreen: true,
  },
  {
    name: "Floral Anarkali Dress",
    category: "Women",
    price: 3999,
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
    description: "Beautiful floral Anarkali dress perfect for festive occasions",
    tags: JSON.stringify(["anarkali", "festive", "floral"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Jaipur", "Lucknow"]),
    skinTones: JSON.stringify(["Fair", "Wheatish"]),
    heights: JSON.stringify(["Short", "Medium"]),
    evergreen: false,
  },
  {
    name: "Red Silk Saree",
    category: "Women",
    price: 5999,
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
    description: "Elegant red silk saree with golden border for special occasions",
    tags: JSON.stringify(["saree", "silk", "wedding"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium", "Tall"]),
    evergreen: true,
  },
  {
    name: "Cotton Kurti with Palazzo",
    category: "Women",
    price: 2499,
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
    description: "Comfortable cotton kurti with palazzo pants for casual wear",
    tags: JSON.stringify(["kurti", "casual", "cotton"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Pune", "Hyderabad"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium", "Tall"]),
    evergreen: false,
  },
  {
    name: "Colorful Kids Kurta Set",
    category: "Kids",
    price: 1299,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    description: "Vibrant kurta set for kids with traditional Indian patterns",
    tags: JSON.stringify(["kurta", "kids", "festive"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Bangalore"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium"]),
    evergreen: false,
  },
  {
    name: "Kids Denim Jacket",
    category: "Kids",
    price: 1999,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    description: "Stylish denim jacket for kids with modern design",
    tags: JSON.stringify(["denim", "jacket", "casual"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Pune"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium"]),
    evergreen: true,
  },
  {
    name: "Indo-Western Fusion Dress",
    category: "Women",
    price: 3499,
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
    description: "Modern Indo-Western fusion dress combining traditional and contemporary styles",
    tags: JSON.stringify(["fusion", "indo-western", "modern"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Bangalore", "Hyderabad"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium", "Tall"]),
    evergreen: false,
  },
  {
    name: "Cotton Pathani Suit",
    category: "Men",
    price: 2799,
    imageUrl: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
    description: "Comfortable cotton Pathani suit for casual and semi-formal occasions",
    tags: JSON.stringify(["pathani", "cotton", "traditional"]),
    cityAvailability: JSON.stringify(["Delhi", "Lucknow", "Hyderabad"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium", "Tall"]),
    evergreen: false,
  },
  {
    name: "Silk Lehenga Choli",
    category: "Women",
    price: 7999,
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
    description: "Stunning silk lehenga choli for weddings and special occasions",
    tags: JSON.stringify(["lehenga", "silk", "wedding"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Jaipur", "Kolkata"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium", "Tall"]),
    evergreen: true,
  },
  {
    name: "Kids Sherwani",
    category: "Kids",
    price: 2299,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    description: "Elegant sherwani for boys for festive and special occasions",
    tags: JSON.stringify(["sherwani", "festive", "formal"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Lucknow"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Short", "Medium"]),
    evergreen: false,
  },
  {
    name: "Printed Palazzo Set",
    category: "Women",
    price: 1899,
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
    description: "Trendy printed palazzo set for everyday comfort",
    tags: JSON.stringify(["palazzo", "casual", "printed"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Pune", "Chennai"]),
    skinTones: JSON.stringify(["Fair", "Wheatish", "Brown"]),
    heights: JSON.stringify(["Medium", "Tall"]),
    evergreen: false,
  },
  {
    name: "Linen Mandarin Shirt",
    category: "Men",
    price: 2199,
    imageUrl: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
    description: "Premium linen mandarin collar shirt for smart casual wear",
    tags: JSON.stringify(["shirt", "linen", "smart-casual"]),
    cityAvailability: JSON.stringify(["Mumbai", "Bangalore", "Goa"]),
    skinTones: JSON.stringify(["Wheatish", "Brown", "Dark"]),
    heights: JSON.stringify(["Medium", "Tall"]),
    evergreen: true,
  },
  {
    name: "Girls Party Frock",
    category: "Kids",
    price: 1599,
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
    description: "Beautiful embroidered party frock for little girls",
    tags: JSON.stringify(["frock", "party", "embroidery"]),
    cityAvailability: JSON.stringify(["Delhi", "Mumbai", "Bangalore"]),
    skinTones: JSON.stringify(["Fair", "Wheatish"]),
    heights: JSON.stringify(["Short", "Medium"]),
    evergreen: false,
  },
]

async function main() {
  console.log('Seeding database...')

  // Clear existing data
  await prisma.order.deleteMany()
  await prisma.styleProfile.deleteMany()
  await prisma.user.deleteMany()
  await prisma.product.deleteMany()

  // Seed products
  for (const product of products) {
    await prisma.product.create({ data: product })
  }

  console.log(`Seeded ${products.length} products`)
  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

import { PrismaClient } from '@prisma/client'
import productsData from '../data/products-demo.json'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting to seed the database...')

  // Clear existing products
  await prisma.product.deleteMany()

  // Insert demo products
  for (const product of productsData) {
    await prisma.product.create({
      data: {
        title: product.title,
        category: product.category,
        evergreen: product.evergreen,
        skinTones: JSON.stringify(product.skinTones),
        heights: JSON.stringify(product.heights),
        weatherTags: JSON.stringify(product.weatherTags),
        imageUrl: product.imageUrl,
        price: product.price,
        description: product.description,
      },
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

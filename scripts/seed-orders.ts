import { PrismaClient, PaymentMethod, PaymentStatus, OrderStatus } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log("Seeding Test Orders...")

    const districts = ["Jaffna", "Colombo", "Kandy", "Galle", "Trincomalee"]
    const statuses = [OrderStatus.NEW, OrderStatus.NEW, OrderStatus.NEW] // All new for claiming

    for (let i = 0; i < 5; i++) {
        const district = districts[i % districts.length]
        await prisma.order.create({
            data: {
                customer_name: `Test Customer ${i + 1}`,
                phone_primary: `077${Math.floor(Math.random() * 10000000)}`,
                address: `${100 + i} Test Lane, ${district}`,
                district: district,
                total_amount: 1500 + (i * 100),
                courier_fee: district === "Jaffna" ? 400 : 250,
                payment_method: i % 2 === 0 ? PaymentMethod.COD : PaymentMethod.BANK_TRANSFER,
                payment_status: i % 2 === 0 ? PaymentStatus.PENDING : PaymentStatus.VERIFIED,
                order_status: OrderStatus.NEW,
            }
        })
    }

    console.log("✅ 5 Test Orders Created with status NEW")
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })

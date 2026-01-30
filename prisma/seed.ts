import { PrismaClient, Role } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    // Create Admin
    const admin = await prisma.user.upsert({
        where: { email: 'admin@vergo.wear' },
        update: {},
        create: {
            email: 'admin@vergo.wear',
            name: 'Super Admin',
            role: Role.admin,
            password_hash: 'hashed_password_123', // In real app, hash this
        },
    })

    // Create Employee
    const employee = await prisma.user.upsert({
        where: { email: 'employee1@vergo.wear' },
        update: {},
        create: {
            email: 'employee1@vergo.wear',
            name: 'John Logistics',
            role: Role.employee,
            password_hash: 'hashed_password_123',
        },
    })

    // Create Products
    const product1 = await prisma.product.create({
        data: {
            name: 'Vergo T-Shirt Basic',
            description: 'Cotton basic t-shirt',
            price: 1500,
            category: 'T-Shirts',
            district_fees: { "Jaffna": 400, "Colombo": 250 },
        },
    })

    console.log({ admin, employee, product1 })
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

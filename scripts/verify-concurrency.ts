import { PrismaClient } from '@prisma/client'
import axios from 'axios' // Using axios or fetch to hit the API, OR just using Prisma directly?
// Since I'm running locally, I can use Prisma directly to simulate the DB transaction behavior?
// BUT, the API handles the logic. I should test the API if possible.
// However, the server isn't running yet (no `npm run dev` in background).
// So I will test the logic by invoking the Prisma transaction logic directly, OR simple start the server?
// To test properly, I should start the server. 
// For now, I'll test the DB logic using Prisma directly in this script as a unit test for the Logic.

const prisma = new PrismaClient()

async function testConcurrency() {
    console.log("Creating Test Order...")
    const order = await prisma.order.create({
        data: {
            customer_name: "Test Customer",
            phone_primary: "0771234567",
            address: "123 Test St",
            district: "Colombo",
            total_amount: 1000,
            courier_fee: 250,
            payment_method: "COD",
            payment_status: "PENDING",
            order_status: "NEW", // Target status
        }
    })

    console.log(`Order Created: ${order.id}`)

    // Simulate 2 employees claiming simultaneously
    const employee1Id = 2 // Assuming from seed
    const employee2Id = 1 // Using Admin ID as 2nd employee for test

    console.log("Simulating concurrent claims...")

    const claimOrder = async (empId: number, name: string) => {
        try {
            // Simulate the Logic in the API:
            const updated = await prisma.$transaction(async (tx) => {
                const count = await tx.order.updateMany({
                    where: { id: order.id, order_status: "NEW" },
                    data: { order_status: "CLAIMED", employee_id: empId }
                })
                if (count.count === 0) throw new Error("Already claimed")
                return empId
            })
            console.log(`${name} SUCCESS`)
            return true
        } catch (e: any) {
            console.log(`${name} FAILED: ${e.message}`)
            return false
        }
    }

    const results = await Promise.all([
        claimOrder(employee1Id, "Employee 1"),
        claimOrder(employee2Id, "Employee 2"),
    ])

    console.log("Results:", results)

    // Cleanup
    await prisma.order.delete({ where: { id: order.id } })
    await prisma.$disconnect()
}

testConcurrency().catch(console.error)

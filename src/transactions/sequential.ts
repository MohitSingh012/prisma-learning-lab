
import prisma from "../prisma";

async function main() {
  const results = await prisma.$transaction([
    prisma.user.create({
      data: {
        firstName: "Transaction",
        lastName: "User",
        email: "transaction@example.com",
        salary: 40000
      }
    }),

    prisma.course.create({
      data: {
        title: "Prisma Transactions",
        code: "TRANS101"
      }
    })
  ]);

  console.log("Transaction Results:", results);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });

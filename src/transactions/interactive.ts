
import prisma from "../prisma";

async function main() {
  const result = await prisma.$transaction(async (tx) => {
    // Find the user
    const user = await tx.user.findUnique({
      where: {
        email: "transaction@example.com"
      }
    });

    if (!user) {
      throw new Error("User not found!");
    }

    // Update user salary
    const updatedUser = await tx.user.update({
      where: {
        id: user.id
      },
      data: {
        salary: 50000
      }
    });

    // Create a course
    const course = await tx.course.create({
      data: {
        title: "Advanced Prisma",
        code: "ADVPRISMA101"
      }
    });

    return {
      updatedUser,
      course
    };
  });

  console.log("Transaction Completed:", result);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });

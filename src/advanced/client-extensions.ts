
import prisma from "../prisma";

// Extend Prisma Client with a computed field
const extendedPrisma = prisma.$extends({
  result: {
    user: {
      fullName: {
        needs: {
          firstName: true,
          lastName: true
        },
        compute(user) {
          return `${user.firstName} ${user.lastName}`;
        }
      }
    }
  }
});

async function main() {
  // Fetch users with the extended field
  const users = await extendedPrisma.user.findMany({
    take: 5
  });

  console.log("Users with Full Name:");

  for (const user of users) {
    console.log({
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName
    });
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });

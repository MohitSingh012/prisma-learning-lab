
import prisma from "../prisma";

async function main() {
  // 1. Soft delete a user
  const deletedUser = await prisma.user.update({
    where: {
      email: "transaction@example.com"
    },
    data: {
      deletedAt: new Date()
    }
  });

  console.log("Soft Deleted User:", deletedUser);

  // 2. Fetch only active users
  const activeUsers = await prisma.user.findMany({
    where: {
      deletedAt: null
    }
  });

  console.log("Active Users:", activeUsers);

  // 3. Fetch deleted users
  const deletedUsers = await prisma.user.findMany({
    where: {
      deletedAt: {
        not: null
      }
    }
  });

  console.log("Deleted Users:", deletedUsers);

  // 4. Restore a deleted user
  const restoredUser = await prisma.user.update({
    where: {
      email: "transaction@example.com"
    },
    data: {
      deletedAt: null
    }
  });

  console.log("Restored User:", restoredUser);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });


import prisma from "../prisma";

async function main() {
  // 1. Count all users
  const totalUsers = await prisma.user.count();

  console.log("Total Users:", totalUsers);

  // 2. Count active users
  const activeUsers = await prisma.user.count({
    where: {
      isActive: true
    }
  });

  console.log("Active Users:", activeUsers);

  // 3. Find minimum, maximum and average salary
  const salaryStats = await prisma.user.aggregate({
    _min: {
      salary: true
    },
    _max: {
      salary: true
    },
    _avg: {
      salary: true
    },
    _count: {
      salary: true
    },
    _sum: {
      salary: true
    }
  });

  console.log("Salary Statistics:", salaryStats);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });

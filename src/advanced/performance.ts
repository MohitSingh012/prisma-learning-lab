
import prisma from "../prisma";

async function main() {
  // 1. Select only required fields
  const users = await prisma.user.findMany({
    select: {
      firstName: true,
      lastName: true,
      email: true
    }
  });

  console.log("Selected Users:", users);

  // 2. Pagination
  const paginatedUsers = await prisma.user.findMany({
    skip: 0,
    take: 5
  });

  console.log("Paginated Users:", paginatedUsers);

  // 3. Retrieve users with posts
  const usersWithPosts = await prisma.user.findMany({
    include: {
      posts: true
    }
  });

  console.log("Users with Posts:", usersWithPosts);

  // 4. Find five highest-paid users
  const topUsers = await prisma.user.findMany({
    take: 5,
    orderBy: {
      salary: "desc"
    },
    select: {
      firstName: true,
      lastName: true,
      salary: true
    }
  });

  console.log("Top Paid Users:", topUsers);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });

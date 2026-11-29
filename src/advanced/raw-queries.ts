
import prisma from "../prisma";

async function main() {
  // 1. Fetch users using raw SQL
  const users = await prisma.$queryRaw`
    SELECT id, first_name, last_name, email, salary
    FROM users
    WHERE salary > ${40000}
  `;

  console.log("Users with salary above 40000:", users);

  // 2. Update salary using raw SQL
  const affectedRows = await prisma.$executeRaw`
    UPDATE users
    SET salary = ${55000}
    WHERE email = ${"transaction@example.com"}
  `;

  console.log("Updated rows:", affectedRows);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });

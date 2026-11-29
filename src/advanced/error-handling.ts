
import prisma from "../prisma";
import { Prisma } from "../../generated/prisma/client";

async function main() {
  try {
    // Try creating a user
    const user = await prisma.user.create({
      data: {
        firstName: "Error",
        lastName: "Testing",
        email: "transaction@example.com",
        salary: 40000
      }
    });

    console.log("User Created:", user);

  } catch (error) {

    if (
      error instanceof Prisma.PrismaClientKnownRequestError
    ) {
      switch (error.code) {
        case "P2002":
          console.log("Error: Email already exists!");
          break;

        case "P2025":
          console.log("Error: Record not found!");
          break;

        case "P2003":
          console.log("Error: Foreign key constraint failed!");
          break;

        default:
          console.log("Prisma Error:", error.code);
      }

    } else {
      console.log("Unexpected Error:", error);
    }
  }
}

main().finally(async () => {
  await prisma.$disconnect();
});


import prisma from "../prisma";

async function main() {
  // Create a user and profile together
  const user = await prisma.user.create({
    data: {
      firstName: "Vikas",
      lastName: "Sharma",
      email: "vikas@example.com",
      salary: 50000,

      profile: {
        create: {
          bio: "Backend Developer",
          location: "Dehradun"
        }
      }
    },
    include: {
      profile: true
    }
  });
    console.log("User with Profile:", user);


  const users = await prisma.user.findMany({
  include: {
    profile: true,
    posts: true,
    courses: true
  }
});

console.log("Users with all relations:", users);


  const updatedUser = await prisma.user.update({
  where: {
    email: "vikas@example.com"
  },
  data: {
    profile: {
      update: {
        location: "Delhi"
      }
    }
  },
  include: {
    profile: true
  }
});

console.log("Updated User:", updatedUser);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });

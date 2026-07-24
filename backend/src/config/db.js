const prisma = require("./prisma");

const connectDB = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log("✅ PostgreSQL Connected");
  } catch (error) {
    console.error("❌ Database Connection Failed");
    console.error(error);
  }
};

module.exports = { connectDB };
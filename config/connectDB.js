import mongoose from "mongoose";
import chalk from "chalk";
const connectDB = async () => {
  mongoose
  .connect(process.env.DB_CONNECTION)
  .then(() => {
    console.log(chalk.yellow("MongoDB connected"));
  })
  .catch((error) => {
    console.error(chalk.red("MongoDB connection failed"));
    console.error(error);
  });}

export default connectDB;



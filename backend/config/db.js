import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://ck7630234_db_user:TechQuiz1234@cluster0.lnwjtzx.mongodb.net/TechQuiz",
    )
    .then(() => {
      console.log("Db Connected");
    });
};

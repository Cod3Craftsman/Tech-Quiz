import { getAuth } from "@clerk/express";
import User from "../models/user.model.js";

export const isAdmin = async (req, res, next) => {
  try {
    const { userId: clerkId } = getAuth(req);

    const user = await User.findOne({ clerkId });

    if (user && user.role === "admin") {
      next();
    } else {
      res.status(403).json({
        message: "Access Denied. Admins Only."
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "Auth Error: ",
      error
    });
  }
};
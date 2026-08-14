import User from "../models/user.model.js";

import { getAuth } from "@clerk/express";

// to get stats from a user
export const getStats = async (req, res) => {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return res.status(400).json({
        message: "Unauthorized",
      });
    }

    const totalUsers = await User.countDocuments();
    const loggedInUsers = await countDocuments({
      isLoggedIn: true,
    });

    res.json({
      totalUsers,
      loggedInUsers,
      loggedInPercentage:
        totalUsers > 0
          ? ((loggedInUsers / totalUsers) * 100).toFixed(2)
          : "0.00",
    });
  } catch (error) {
    console.log("Admin stats error", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

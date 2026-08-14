import User from "../models/user.model.js";
import "dotenv/config";
import { Webhook } from "svix";

export const clerkWebhook = async (req, res) => {
  try {
    console.log("Webhook HIT🔥");
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;
    const payload = req.body.toString();
    const headers = req.headers;
    const wh = new Webhook(WEBHOOK_SECRET);
    const evt = wh.verify(payload, {
      "svix-id": headers["svix-id"],
      "svix-timestamp": headers["svix-timestamp"],
      "svix-signature": headers["svix-signature"],
    });
    const { type, data } = evt;
    console.log("Event Type: ", type);
    if (type === "user.created") {
      const primaryEmail =
        data.email_addresses?.find(
          (e) => e.id === data.primary_email_address_id,
        )?.email_address || "";

      const role = primaryEmail === "ck7630234@gmail.com" ? "admin" : "user";
      await User.findOneAndUpdate(
        { clerkId: data.id },
        {
          clerkId: data.id,
          email: primaryEmail,
          fullName: `${data.first_name || ""} ${data.last_name || ""}`,
          role: role,
        },
        { upsert: true, new: true },
      );
    }

    if (type === "session.created") {
      console.log("LOGIN DETECTED");
      await User.findOneAndUpdate(
        {
          clerkId: data.user_id,
        },
        {
          isLoggedIn: true,
        },
        {
          upsert: true,
          new: true,
        },
      );
    }

    if (type === "session.ended") {
      console.log("LOGOUT DETECTED");
      await User.findOneAndUpdate(
        {
          clerkId: data.user_id,
        },
        { isLoggedIn: false },
      );
    }

    if (type === "session.removed") {
      console.log("LOGOUT DETECTED");
      await User.findOneAndUpdate(
        {
          clerkId: data.user_id,
        },
        { isLoggedIn: false },
      );
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.log("WEBHOOK ERROR: ", error);
    res.status(400).json({
      error: "Webhook Error",
    });
  }
};

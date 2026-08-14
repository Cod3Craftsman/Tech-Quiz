import Result from "../models/result.model.js";
import { getAuth } from "@clerk/express";

// create a result
export const createMyResult = async (req, res) => {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return res.status(401).json({
        error: "Unauthorized",
      });
    }

    const result = await Result.create({
      ...req.body,
      userId,
    });
    res.json(result);

  } catch (error) {
    console.log("Create result error: ", error)
    res.status(500).json({error: "Failed in creating result"})
  }
};



// to get result for the logged-in user 
export const getMyResults = async(req , res )=>{
  const {userId} = getAuth(req)
  const results = await Result.find({userId}).sort({createdAt: -1})
  res.json(results)

}

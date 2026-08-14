import express from "express";
import {
  createMyResult,
  getMyResults,
} from "../controllers/result.controller.js";
import { executionAsyncResource } from "node:async_hooks";

const router = express.Router()

router.post("/save-result", createMyResult);
router.get("/my-result", getMyResults);

export default router;

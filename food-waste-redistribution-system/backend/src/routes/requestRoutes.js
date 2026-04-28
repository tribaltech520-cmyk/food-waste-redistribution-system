import { Router } from "express";
import {
  createFoodRequest,
  getMyRequests,
  updateRequestStatus,
} from "../controllers/requestController.js";
import { ROLES } from "../constants/roles.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", protect, authorize(ROLES.RECEIVER, ROLES.ADMIN), createFoodRequest);
router.get("/mine", protect, getMyRequests);
router.patch("/:id/status", protect, updateRequestStatus);

export default router;

import { Router } from "express";
import {
  addListing,
  editListing,
  getListings,
  getMyListings,
  updateListingStatus,
} from "../controllers/listingController.js";
import { ROLES } from "../constants/roles.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getListings);
router.get("/mine", protect, authorize(ROLES.DONOR, ROLES.ADMIN), getMyListings);
router.post("/", protect, authorize(ROLES.DONOR, ROLES.ADMIN), addListing);
router.put("/:id", protect, authorize(ROLES.DONOR, ROLES.ADMIN), editListing);
router.patch("/:id/status", protect, authorize(ROLES.DONOR, ROLES.ADMIN), updateListingStatus);

export default router;

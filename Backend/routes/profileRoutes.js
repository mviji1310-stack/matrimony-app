import express from 'express';
import upload from "../multer.js";

import { 
  createProfile, 
  deleteProfile, 
  getAllProfiles, 
  getSingleProfile, 
  updateProfile
 } 
 from '../controller/profileController.js';
const router = express.Router();

router.post("/profile", upload.single("image"), createProfile);


router.route("/profiles").get(getAllProfiles)
router.route("/profile/:id").get(getSingleProfile);
// router.route("/profile/:id").put(updateProfile);
router.put("/profile/:id", upload.single("image"), updateProfile);

router.route("/profile/:id").delete(deleteProfile);


export default router;

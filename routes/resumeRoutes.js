const express = require("express");
const router = express.Router();
const verifyUser = require("../middlewares/verifyUser");

const { createResume, saveResume, getResume, downloadResume, storeResumeActivity } = require("../controllers/resumeController");

router.post("/create", createResume);
router.post("/save", saveResume);
router.get("/get", getResume);
router.get("/download", verifyUser, downloadResume);
router.post("/store-activity", verifyUser, storeResumeActivity);

module.exports = router;
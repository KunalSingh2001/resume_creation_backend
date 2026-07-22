const express = require("express");
const router = express.Router();

const { createResume, saveResume, getResume, downloadResume } = require("../controllers/resumeController");

router.post("/create", createResume);
router.post("/save", saveResume);
router.get("/get", getResume);
router.get("/download", downloadResume);

module.exports = router;
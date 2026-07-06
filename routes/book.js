const express = require("express");
const router = express.Router();
const bookController = require("../controllers/book");
const auth = require("../middleware/auth");
const multer = require("../middleware/multer-config");

router.get("/", bookController.getAllBooks);
router.get("/:id", bookController.getOneBook);
router.get("/bestrating", bookController.bestRating);
router.post("/", auth, multer, bookController.createBook);
router.post("/:id/rating", auth, bookController.rateBook);
router.put("/:id", auth, multer, bookController.updateBook);
router.put("/:id", auth, bookController.deleteBook);

module.exports = router;

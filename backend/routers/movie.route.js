const express = require("express");
const router = express.Router();
const filmController = require("../controllers/movie.controller");
const upload = require("../middlewares/upload");

router.post("/", upload.array("images", 5), filmController.addFilmEntry);
router.get("/", filmController.listAllFilms);
router.get("/:id", filmController.getFilmDetails);
router.put("/:id", upload.array("images", 5), filmController.modifyFilm);
router.delete("/:id", filmController.removeFilm);

module.exports = router;

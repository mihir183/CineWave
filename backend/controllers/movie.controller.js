const Film = require("../models/movie.model");

// Create a new film with images
exports.addFilmEntry = async (req, res) => {
  try {
    const { title, description, releaseDate, rating } = req.body;


    const mediaPaths = req.files ? req.files.map(file => file.path) : [];

    const filmObject = new Film({
      title,
      description,
      releaseDate,
      rating,
      images: mediaPaths,
    });

    const savedEntry = await filmObject.save();
    res.status(201).json(savedEntry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all films
exports.listAllFilms = async (req, res) => {
  try {
    const filmCollection = await Film.find();
    res.status(200).json(filmCollection);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single film by ID
exports.getFilmDetails = async (req, res) => {
  try {
    const filmItem = await Film.findById(req.params.id);
    if (!filmItem) return res.status(404).json({ message: "Film not found" });
    res.status(200).json(filmItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update film
exports.modifyFilm = async (req, res) => {
  try {
    const { title, description, releaseDate, rating } = req.body;
    const patchData = { title, description, releaseDate, rating };

    if (req.files && req.files.length > 0) {
      patchData.images = req.files.map(file => file.path);
    }

    const updatedEntry = await Film.findByIdAndUpdate(
      req.params.id,
      patchData,
      { new: true }
    );

    if (!updatedEntry) return res.status(404).json({ message: "Film not found" });
    res.status(200).json(updatedEntry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete film
exports.removeFilm = async (req, res) => {
  try {
    const deletedEntry = await Film.findByIdAndDelete(req.params.id);
    if (!deletedEntry) return res.status(404).json({ message: "Film not found" });
    res.status(200).json({ message: "Film deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import express from 'express';

const router = express.Router();
let movies = [];

router.get("/", (req, res) => {
    res.json(movies);
});

router.get("/:id", (req, res) => {
    const movie = movies.find(m => m.id === req.params.id);
    if (movie) {
        res.json(movie);
    } else {
        res.status(404).json({ message: "Movie not found" });
    }
});

router.post("/", (req, res) => {
    const movie = {id: Date.now().toString(), ...req.body};
    movies.push(movie);
    res.status(201).json(movie);
});

router.patch("/:id", (req, res) => {
    const movie = movies.find(m => m.id === req.params.id);
    if (movie) {
        Object.assign(movie, req.body);
        res.json(movie);
    } else {
        res.status(404).json({ message: "Movie not found" });
    }
});

router.delete('/:id', (req, res) => {
  movies = movies.filter(m => m.id !== req.params.id);
  res.status(204).send();
});

export default router;
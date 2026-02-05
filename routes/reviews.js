import express from "express";
const router = express.Router({ mergeParams: true });
let reviews = [];

router.get("/", (req, res) => {
    res.json(reviews.filter(r => r.movieId === req.params.movieId));
});

router.post("/", (req, res) => {
    const review = {id: Date.now().toString(), movieId: req.params.movieId, ...req.body};
    reviews.push(review);
    res.status(201).json(review);
}); 

export default router;

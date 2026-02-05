import express from "express";
import moviesRouter from "./movies.js";
import reviewsRouter from "./reviews.js";
import usersRouter from "./users.js";

const router = express.Router();
router.use("/movies", moviesRouter);
router.use("/movies/:movieId/reviews", reviewsRouter);
router.use("/users", usersRouter);

export default router;
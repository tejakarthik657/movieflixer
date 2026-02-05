import express from "express";

const router = express.Router();
let users = [];

router.get("/", (req, res) => {
    res.json(users);
});

router.post("/", (req, res) => {
    const user = {id: Date.now().toString(), ...req.body};
    users.push(user);
    res.status(201).json(user);
});

export default router;
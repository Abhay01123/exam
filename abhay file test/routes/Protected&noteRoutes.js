const express = require("express");
const router = express.Router();
const Note = require("../models/noteModel");
const auth = require("../middleware/authMiddleware");

// (Protected Route)
router.post("/", auth, async (req, res) => {
    try {
        const { title, content } = req.body;
        const userId = req.user.id;

        const note = await Note.create({
            title,
            content,
            user: userId
        });

        const io = req.app.get("io");
        io.emit("newNote", { user: req.user.name, title: note.title });

        res.status(201).json({ success: true, message: "Note created", note });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

router.get("/", auth, async (req, res) => {
    try {
        const userId = req.user.id;
        const notes = await Note.find({ user: userId }).sort({ createdAt: -1 });

        res.status(200).json({ success: true, notes });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;

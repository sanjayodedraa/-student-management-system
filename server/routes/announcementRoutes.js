const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Create Announcement
router.post("/", (req, res) => {

    const { title, message } = req.body;

    const sql =
        "INSERT INTO announcements (title, message) VALUES (?, ?)";

    db.query(sql, [title, message], (err) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json({
            message: "Announcement Posted Successfully"
        });

    });

});

// Get Announcements
router.get("/", (req, res) => {

    db.query(
        "SELECT * FROM announcements ORDER BY created_at DESC",
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.json(result);

        });

});

module.exports = router;

// Delete Announcement
router.delete("/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM announcements WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json({
            message: "Announcement Deleted Successfully"
        });

    });

});
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Upload Assignment
router.post("/", (req, res) => {

    const { subject, title, description, dueDate } = req.body;

    const sql = `
        INSERT INTO assignments
        (subject, title, description, due_date)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [subject, title, description, dueDate],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.json({
                message: "Assignment Uploaded Successfully"
            });

        }
    );

});

// Get all assignments

router.get("/", (req, res) => {

    const sql = "SELECT * FROM assignments ORDER BY created_at DESC";

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                message: "Database Error"
            });

        }

        res.json(result);

    });

});

// Delete Assignment

router.delete("/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM assignments WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json({
            message: "Assignment Deleted Successfully"
        });

    });

});

module.exports = router;
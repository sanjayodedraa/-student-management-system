const express = require("express");
const router = express.Router();
const multer = require("multer");
const db = require("../config/db");

// Configure where uploaded files will be stored
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }

});

const upload = multer({ storage: storage });

// Upload Study Material
router.post("/", upload.single("file"), (req, res) => {

    const { subject, title } = req.body;

    const fileName = req.file.filename;

    const sql = `
        INSERT INTO study_materials
        (subject, title, file_name)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [subject, title, fileName], (err) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json({
            message: "Study Material Uploaded Successfully"
        });

    });

});

module.exports = router;


// Get Study Materials

router.get("/", (req, res) => {

    const sql = "SELECT * FROM study_materials ORDER BY uploaded_at DESC";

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
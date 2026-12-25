const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/", (req, res) => {

    const { userid, password } = req.body;

    const sql = `
        SELECT * FROM users
        WHERE userid = ? AND password = ?
    `;

    db.query(sql, [userid, password], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        if (result.length === 0) {

            return res.json({
                success: false,
                message: "Invalid User ID or Password"
            });

        }

        res.json({

            success: true,
            role: result[0].role

        });

    });

});

module.exports = router;
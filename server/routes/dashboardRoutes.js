const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/stats", (req, res) => {

    const stats = {};

    db.query("SELECT COUNT(*) AS totalStudents FROM users WHERE role='Student'", (err, studentResult) => {

        if (err) return res.status(500).json(err);

        stats.students = studentResult[0].totalStudents;

        db.query("SELECT COUNT(*) AS totalTeachers FROM users WHERE role='Teacher'", (err, teacherResult) => {

            if (err) return res.status(500).json(err);

            stats.teachers = teacherResult[0].totalTeachers;

            db.query("SELECT COUNT(*) AS totalAssignments FROM assignments", (err, assignmentResult) => {

                if (err) return res.status(500).json(err);

                stats.assignments = assignmentResult[0].totalAssignments;

                db.query("SELECT COUNT(*) AS totalAnnouncements FROM announcements", (err, announcementResult) => {

                    if (err) return res.status(500).json(err);

                    stats.announcements = announcementResult[0].totalAnnouncements;

                    res.json(stats);

                });

            });

        });

    });

});

module.exports = router;
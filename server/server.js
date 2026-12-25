const assignmentRoutes = require("./routes/assignmentRoutes");
const announcementRoutes = require("./routes/announcementRoutes");
const studyMaterialRoutes = require("./routes/studyMaterialRoutes");
const loginRoutes = require("./routes/loginRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");


const express = require('express');
const cors = require('cors');
const db = require("./config/db");


const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/dashboard", dashboardRoutes);


app.use("/assignments", assignmentRoutes);
app.use("/announcements", announcementRoutes);
app.use("/study-materials", studyMaterialRoutes);
app.use("/login", loginRoutes);

app.get('/', (req, res) => {
  res.send('SMS API is running');
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

//request --> middleware --> route --> response
//middleware acts as a middle-man, that has authority to accept/deny/modify/... request before response is sent

app.use(express.json()); //this is middleware

//basic route
app.get("/", (req, res) => {
   res.json({
        message: 'Kendo Attendance System running'
   });
});

app.get("/health", (req, res) => {
    res.json({
        uptime: process.uptime(),
        timestamp: new Date()
    });
});

app.get("/status", (req, res) => {
    res.json({
        status: "online", //i want to make this more proactive instead of hardcoding
        version: "v1.0.0"
    });
});

app.listen(PORT, () => {
   console.log(`Server running on http://localhost:${PORT}`);
});
const express = require('express');
const os = require('os');
const app = express();
const port = 3000;

app.use(express.json());

app.post('/enroll', (req, res) => {
    console.log(`[Exams Service] Enrollment handled by ${os.hostname()}`);

    // Simulazione logica di iscrizione
    const { studentId, courseId } = req.body;

    res.status(201).json({
        status: "Enrolled",
        message: `Student ${studentId} enrolled in ${courseId}`,
        processed_by: os.hostname(),
        timestamp: new Date().toISOString()
    });
});

app.listen(port, () => {
    console.log(`Exams Service listening on port ${port}`);
});

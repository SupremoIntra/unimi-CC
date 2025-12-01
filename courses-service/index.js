const express = require('express');
const os = require('os'); // Serve per leggere l'hostname del container
const app = express();
const port = 3000;

// Dati fittizi
const courses = [
    { id: 'C01', name: 'Cloud Computing Technologies', prof: 'Ardagna/Anisetti' },
    { id: 'C02', name: 'Sistemi Distribuiti', prof: 'Santini' },
    { id: 'C03', name: 'Sicurezza Informatica', prof: 'Vimercati' }
];

app.get('/courses', (req, res) => {
    // Log per la demo
    console.log(`[Courses Service] Request handled by ${os.hostname()}`);
    
    res.json({
        service: "Courses Catalog",
        served_by_node: os.hostname(), // FONDAMENTALE per dimostrare il Load Balancing
        data: courses
    });
});

app.listen(port, () => {
    console.log(`Courses Service listening on port ${port}`);
});

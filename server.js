const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const CSV_PATH = path.join(__dirname, 'data.csv');

// Ensure CSV file exists with headers
if (!fs.existsSync(CSV_PATH)) {
    fs.writeFileSync(
        CSV_PATH,
        'Franco Parisi,Jeannette Jara,Marco Enríquez-Ominami,Johannes Kaiser,José Antonio Kast,Eduardo Artés,Evelyn Matthei,Harold Mayne-Nicholls,Fecha\n'
    );
}

app.post('/submit', (req, res) => {
    const data = req.body;

    const row = [
        data['Franco Parisi Fernández'] || '',
        data['Jeannette Jara Román'] || '',
        data['Marco Enríquez-Ominami'] || '',
        data['Johannes Kaiser'] || '',
        data['José Antonio Kast'] || '',
        data['Eduardo Artés'] || '',
        data['Evelyn Matthei'] || '',
        data['Harold Mayne-Nicholls'] || '',
        new Date().toISOString()
    ].join(',') + '\n';

    fs.appendFileSync(CSV_PATH, row);

    res.json({ message: 'OK' });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});

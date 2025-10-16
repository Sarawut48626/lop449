import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); 

const app = express();
const port = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, 'petdb.json');

const readData = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading perdata.json:", error);
        return [];
    }
};

const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
};

app.use(express.json());
app.use(cors());

app.get('/api/pets', (req, res) => {
    const data = readData();
    res.json(data);
});

app.get('/api/pets/:id', (req, res) => {
    const itemId = parseInt(req.params.id, 10);
    const data = readData();
    const item = data.find(item => item.petId === itemId);

    if (item) {
        res.json(item);
    } else {
        res.status(404).json({ message: 'Pet not found' });
    }
});

app.post('/api/pets', (req, res) => {
    const newData = req.body;
    const data = readData();

    const newId = data.length > 0 ? Math.max(...data.map(item => item.petId)) + 1 : 1;
    const itemToAdd = { petId: newId, ...newData };

    data.push(itemToAdd);
    writeData(data);

    res.status(201).json({ message: 'Data added successfully', addedItem: itemToAdd });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
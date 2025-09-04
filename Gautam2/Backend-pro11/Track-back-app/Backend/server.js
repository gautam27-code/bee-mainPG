const express = require('express');
const fs = require('fs');
const cors = require('cors'); // Cross Origin Resource Sharing
const app = express();
const PORT = 5000;

const { v4: uuidv4 } = require('uuid'); //For creating unique IDs

app.use(express.json()); // To parse incoming JSON data from the request body
app.use(cors()); // CORS for the app to accept requests from different origins

const FILE_PATH = './lostItems.json';

// Read lost items from file1
const readData = () => {
    if (!fs.existsSync(FILE_PATH)) return []; // If the file doesn't exist, return an empty array
    const data = fs.readFileSync(FILE_PATH); // Read the file content
    return JSON.parse(data); // Parse and return the data as a JavaScript object
};
/////////////////////////////


// Write lost items to file
const writeData = (data) => {
    fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
};

// Get all lost items
app.get('/lost-items', (req, res) => {
    res.json(readData()); //send data as JSON format
});

// Add a new lost item
app.post('/add-lost-items', (req, res) => {
    console.log("Received data:", req.body); // Debugging log

    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ message: "Invalid request. No data received." });
    }

    const lostItems = readData();
    const newItem = {
        id: uuidv4(), // Assign a unique ID
        ...req.body
    }
    lostItems.push(newItem);

    writeData(lostItems);
    res.json({ message: 'Item added successfully',
        id: newItem.id
     });
});


// Update an existing lost item
app.put('/lost-items/:id', (req, res) => {

    const lostItems = readData();
    const { id } = req.params;

    const index = lostItems.findIndex(item => item.id === id);

    if (index !== -1) { 
        lostItems[index] = { ...lostItems[index], ...req.body };
        /////////////////
        writeData(lostItems);
        res.json({ message: 'Item updated successfully' });
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
});

// Delete an item
app.delete('/lost-items/:id', (req, res) => {
    let lostItems = readData();
    const { id } = req.params;

    const filteredItems = lostItems.filter(item => item.id !== id);

    if(filteredItems.length === lostItems.length) {
        return res.status(404).json({message: 'Item not found'});    
    }

    writeData(filteredItems);
    res.json({message: 'Item deleted successfully'});
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// In-memory data
let data = [
    { id: 1, name: 'John', age: 30 },
    { id: 2, name: 'Jane', age: 25 },
    { id: 3, name: 'Akash', age: 20 }
];

// Home route
app.get('/', (req, res) => {
    res.send('Hello World');
});

// Get all data
app.get('/getdata', (req, res) => {
    res.json(data);
});

// Save new data (ID auto-generate)
app.post('/savedata', (req, res) => {
    const newData = {
        id: data.length > 0 ? data[data.length - 1].id + 1 : 1,
        ...req.body
    };

    data.push(newData);
    res.json({
        message: 'Data saved successfully',
        data: newData
    });
});

// Delete data by ID
app.delete('/deletedata/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = data.findIndex(item => item && item.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Data not found' });
    }

    data.splice(index, 1);
    res.json({ message: 'Data deleted successfully' });
});

// Update data by ID (SAFE PUT)
app.put('/updatedata/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid ID' });
    }

    const index = data.findIndex(item => item && item.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Data not found' });
    }

    data[index] = {
        ...data[index],   // old data safe
        ...req.body,      // updated fields
        id: id             // id locked
    };

    res.json({
        message: 'Data updated successfully',
        data: data[index]
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

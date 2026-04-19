const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

// Route test
app.get('/api/test', (req, res) => {
    res.json({ message: "API Studio70 OK" });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

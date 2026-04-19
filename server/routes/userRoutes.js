const express = require('express');
const router = express.Router();

// Example route for user registration
router.get('/', (req, res) => {
    res.json([{ name: "Johne Doe"}, { name: "Ben"}])
});

module.exports = router;
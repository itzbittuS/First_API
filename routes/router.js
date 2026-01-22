const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    try {
        const data = {
            "message": "API is working properly",
            "status": "success"
        }
        res.json(data);
    } catch (error) {
        console.error('Error handling /api request:', error);
    }
});

module.exports = router;

const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();

app.use(cors());
app.use(express.static('.'));
app.use(express.json());

app.post('/api/unblocker', async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({ error: 'URL is required' });
        }

        // Fetch the URL with proxy headers
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            },
            timeout: 10000
        });

        res.json({
            success: true,
            content: response.data,
            message: 'Much unblocker! Such access! WOW!'
        });
    } catch (error) {
        res.status(500).json({
            error: 'Could not access the site',
            details: error.message
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🐕 Doge Unblocker running on port ${PORT}`);
    console.log('Much proxy, such server, WOW!');
});
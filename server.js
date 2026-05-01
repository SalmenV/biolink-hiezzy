require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Route: Halaman Utama
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'index.html')));

// Route: Fetch Data TikTok
app.get('/api/tiktok', async (req, res) => {
    try {
        const { data } = await axios.get('https://tiktok-scraper7.p.rapidapi.com/user/info', {
            params: { unique_id: 'hiezzy' },
            headers: {
                'X-RapidAPI-Key': process.env.TIKTOK_API_KEY,
                'X-RapidAPI-Host': 'tiktok-scraper7.p.rapidapi.com'
            }
        });

        // Ekstrak data spesifik dengan teknik Destructuring (lebih rapi)
        const { followerCount: followers, videoCount: videos, heartCount: likes } = data.data.stats;
        
        res.json({ followers, videos, likes });

    } catch (error) {
        console.error('❌ API Error:', error.message);
        res.status(500).json({ error: 'Gagal fetch data TikTok' });
    }
});

// Start Server (tetap ada biar kamu tetap bisa run lokal di komputer pakai 'npm run dev')
app.listen(PORT, () => console.log(`🚀 Server Biolink running on http://localhost:${PORT}`));

// ==========================================
// EXPORT UNTUK VERCEL (WAJIB)
// ==========================================
module.exports = app;
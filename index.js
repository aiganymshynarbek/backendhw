const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;

app.get('/coin/:id', async (req, res) => {
    const coinId = req.params.id; 

    try {
        
        const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${coinId}`);
        
       
        if (!response.data) {
            throw new Error('Данные от API не получены');
        }

        const customData = {
            name: response.data.name,
            symbol: response.data.symbol,
            price_usd: response.data.market_data.current_price.usd,
            description: response.data.description.en.split('.')[0] + '.' 
        };

        res.json(customData);

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: `Не удалось получить данные для "${coinId}". Проверьте правильность ID или попробуйте позже.`
        });
    }
});

app.get('/', (req, res) => {
    res.send('Сервер работает! Используйте /coin/название_монеты, например: /coin/bitcoin');
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
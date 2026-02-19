import axios from 'axios';

const API_KEY = 'd34d754964b7d117879586e8ddd7f44c';
const BASE_URL = 'http://api.weatherstack.com';

const testHistory = async (query, date) => {
    console.log(`Testing history for: "${query}" on ${date}`);
    try {
        const response = await axios.get(`${BASE_URL}/historical`, {
            params: {
                access_key: API_KEY,
                query: query,
                historical_date: date,
                hourly: 1
            },
        });
        console.log('Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error Message:', error.message);
        if (error.response) {
            console.error('Response Status:', error.response.status);
            console.error('Response Data:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('No response received');
        }
    }
    console.log('-----------------------------------');
};

const run = async () => {
    // Test with a valid city and a recent past date (e.g., yesterday)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const dateStr = yesterday.toISOString().split('T')[0];

    await testHistory('New York', dateStr);
};

run();

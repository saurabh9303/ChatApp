import express from 'express';

export const route = express.Router();

route.get('/send', (req, res) => {
    res.send('send message route');
});

export default route;



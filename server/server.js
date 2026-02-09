import express from 'express';
import cors from 'cors';

const app = express();

app.get('/', (req, res) => {
    res.send('Hello World!');
    }
);

app.listen(5000, () => {
    console.log('Server is running on port http://localhost:5000');
    }
);
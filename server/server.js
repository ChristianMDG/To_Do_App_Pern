import express from 'express';
import cors from 'cors';
import todoRoutes from './routes/todo.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
    }
);

app.use('/todos', todoRoutes);

app.listen(5000, () => {
    console.log('Server is running on port http://localhost:5000');
    }
);
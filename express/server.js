import express from 'express';
import cors from 'cors'
import { connectDB } from './db.js';
const app = express();


try {
    connectDB();
    console.log("connect to db");
} catch (err) {
    console.error(err);
    process.exit(1);
}

// Global middleware
app.use(cors());
app.use(express.json());

// Request logger middleware
const reqLogger = (req, res, next) => {
    console.log(`${req.method} ${req.url} ${new Date().toISOString()}`);
    next();
};

// app.use(reqLogger);

const PORT = process.env.PORT || 4000;

app.get('/health', reqLogger, (req, res) => {
    res.send('Hey I am healthy');
});

app.post('/api/users', (req, res) => {
    throw new Error("something went Wrong!");
    console.log('body', req.body.name);
    res.json({});
});

app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({ message: 'something broke!' });
})

app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));

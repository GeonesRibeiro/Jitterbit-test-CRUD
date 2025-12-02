import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import publicRoutes from './routes/Public.js';

dotenv.config();

const app = express();
app.use(express.json());

// loga requisições para ajudar a diagnosticar qual rota foi chamada
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});

app.use('/', publicRoutes);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ordersdb';

const start = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Conectado ao MongoDB');

        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`Servidor rodando na porta ${port}`);
        });
    } catch (err) {
        console.error('Erro conectando ao MongoDB:', err);
        process.exit(1);
    }
};

start();
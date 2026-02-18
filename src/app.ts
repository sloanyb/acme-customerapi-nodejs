import 'reflect-metadata';
import express from 'express';
import customerRouter from './controller/CustomerController';

const app = express();
app.use(express.json());

app.use('/api/customers', customerRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Customer API running on port ${PORT}`);
});

export default app;

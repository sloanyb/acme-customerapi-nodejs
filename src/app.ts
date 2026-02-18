import 'reflect-metadata';
import express from 'express';

const app = express();
app.use(express.json());

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Customer API running on port ${PORT}`);
});

export default app;

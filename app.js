import express from 'express';
import cookieParser from 'cookie-parser';

import { PORT } from './config/env.js';

import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import subscriptionsRouter from './routes/subscriptions.routes.js';
import connectToDb from './database/mongodb.js';
import errorMiddleware from './middlewares/error.middleware.js';
import arcjetMiddleware from './middlewares/arcjet.middleware.js';

const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(arcjetMiddleware)

app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/subscriptions', subscriptionsRouter);

app.use(errorMiddleware)

app.get('/', (req, res) => {
    res.send("Hello world")
})

app.listen(PORT, async () => {
    console.log(`Server is running at http://localhost:${PORT}`)
    await connectToDb()
})

export default app;
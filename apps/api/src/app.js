import express from 'express';
import AppError from './shared/errors/AppError.js';
import authRouter from './module/auth/auth.routes.js';
import helmet from 'helmet'
import cors from 'cors'
import usersRouter from './module/users/users.routes.js';

const app = express();

app.use(helmet());

app.use(cors());

app.use(express.json());


app.get('/health',(req, res, next)=>{
   res.send('Hi Server is perfectly running!!');
});

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', usersRouter);


app.use((req, res, next)=>{
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
})

export default app;
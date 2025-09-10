import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import {sql, poolPromise, dbconfig } from '../db';
import users from './routes/users/users';
import authors from './routes/authors/authors';
import books from './routes/books/books';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());
app.use('/users', users);
app.use('/authors', authors);
app.use('/books', books);

// Example route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, TypeScript + Express!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} ${process.env.NODE_ENV} mode`);
});

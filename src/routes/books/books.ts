import { Router, Request, Response } from 'express';
import { sql, poolPromise } from '../../../db';

const router = Router();

router.get('/books-with-authors', async (req: Request, res: Response) => {
try {
    console.log('AAAAAA');
    const pool = await poolPromise;
    const request = pool.request();
    request.input("BookId", sql.Int, null);
    let result = await request.execute("BooksWithAuthorsNested");
    const parsed = result.recordset.map(row => ({
      ...row,
      Authors: JSON.parse(row.Authors)
    }));
    res.status(200)
    .json(parsed);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});

router.get('/books-with-authors/:id', async (req: Request, res: Response) => {
    try {
    console.log('BBBBBB');
    const bookid = req.params.id ? parseInt(req.params.id) : null;
    const pool = await poolPromise;
    const request = pool.request();
    request.input("BookId", sql.Int, bookid);
    let result = await request.execute("BooksWithAuthorsNested");
    const parsed = result.recordset.map(row => ({
      ...row,
      Authors: JSON.parse(row.Authors)
    }));
    res.status(200)
    .json(parsed);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});

router.get('/', async (req: Request, res: Response) => {
  try {
    console.log('CCCCCC');
    let pool = await poolPromise;
    let result = await pool
        .request()
        .query("SELECT * FROM Books");
    res
        .status(200)
        .json(result.recordset);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    console.log('DDDDDD');
    const userId = parseInt(req.params.id);
    let pool = await poolPromise;
    let result = await pool
      .request()
      .input("id", sql.Int, userId)
      .query("SELECT * FROM Books WHERE Id=@id");
    res.status(200)
      .json(result);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});

export default router;
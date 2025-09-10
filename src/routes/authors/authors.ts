import { Router, Request, Response } from 'express';
import { sql, poolPromise } from '../../../db';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    let pool = await poolPromise;
    let result = await pool
        .request()
        .query("SELECT * FROM Authors");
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
    const userId = parseInt(req.params.id);
    let pool = await poolPromise;
    let result = await pool
      .request()
      .input("id", sql.Int, userId)
      .query("SELECT * FROM Authors WHERE Id=@id");
    res.status(200)
      .json(result.recordset);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});

export default router;
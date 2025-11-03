import express from 'express';
import { createBook, calculateFine } from '../controllers/bookController.js';

const router = express.Router();

router.post('/books', createBook);
router.post('/calculate-fine', calculateFine);

export default router;

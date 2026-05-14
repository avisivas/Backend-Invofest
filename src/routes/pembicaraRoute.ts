import express from 'express';
import { getPembicara, createPembicara } from '../controllers/pembicaraController';

const router = express.Router();

router.get("/", getPembicara);
router.post("/", createPembicara);

export default router;
import express from 'express';
import {getAllTaxRecord,getTaxRecordById,createTaxRecordCTRL } from '../controllers/taxController.js'

const router= express.Router();
 router.get('/',getAllTaxRecord);
 router.get('/:id',getTaxRecordById);
 router.post('/', createTaxRecordCTRL)

 export default router;
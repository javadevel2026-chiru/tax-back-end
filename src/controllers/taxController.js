import TaxService from "../services/taxService.js";

export async function getAllTaxRecord(req, res, next) {
    try {
        const records = await taxService.getAllTaxRecord();
        res.json(records);
    } catch (err) {
        console.log(err);
    }
}
export async function getTaxRecordById(req, res, next) {
    try {
        const records = await taxService.getTaxRecordById(req.params.id);
        res.json(records);
    } catch (err) {
        console.log(err);
    }
}

export async function createTaxRecordCTRL(req, res, next) {
    try {
        const data = req.body;
        const record = await TaxService.createTaxRecord(data);
        res.status(201).json(record);
    } catch (err) {
        console.log(err);
        res.statis(500).json({ msg: err.message });
    }
}
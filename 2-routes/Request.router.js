
const express = require('express');
const router = express.Router();
const service = require('../3-services/RequestService');
const RequestService = require('../3-services/RequestService');


// נתיב GET לשליפת כל הבקשות
router.get('/', async (req, res) => {
    const filters = req.query;  // מקבל את פרטי הסינון מתוך query parameters
    const result = await service.getAll(filters);
    res.json(result);  // מחזיר את התוצאה כ-JSON
});
router.get('/:id', async (req, res) => {
    let result = await service.getRequestById(req.params.id);
    res.json(result);
});


router.put('/:id/:volunteerCode', async (req, res, next) => {
    const { id, volunteerCode } = req.params;

    try {
        const updatedRequest = await RequestService.update(id, volunteerCode);
        if (!updatedRequest) {
            return res.status(404).json({ message: 'Request not found' });
        }
        res.status(200).json(updatedRequest);
    } catch (error) {
        console.error(error);
        next(error); 
    }
});


module.exports = router;




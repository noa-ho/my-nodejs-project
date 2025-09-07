
const express = require('express');
const router = express.Router();
const service = require('../3-services/VolunteersService');
const Volunteers = require('../data/Volunteers');
const request = require('../data/request');


router.post('/', (req, res) => {
   const { firstName, lastName, phone, expertiseTypes } = req.body;

   // בדיקה אם כל הנתונים הנדרשים נשלחו
   if (!firstName || !lastName || !phone || !expertiseTypes) {
       return res.status(400).json({ error: 'All fields are required: firstName, lastName, phone, expertiseTypes.' });
   }
   // יצירת מתנדב חדש
   const newVolunteer = {
      volunteerCode: Math.max(...Volunteers.map(cat => cat.volunteerCode), 0) + 1, // יצירת מזהה ייחודי
      firstName, 
      lastName, 
      phone,
      expertiseTypes
   };

   // הוספת המתנדב החדש למערכת
   Volunteers.push(newVolunteer);

   // תגובה עם המידע של המתנדב החדש
   res.status(201).json({
       message: 'New volunteer created successfully.',
       volunteer: newVolunteer
   });
});




module.exports = router;
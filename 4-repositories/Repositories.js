const { request } = require('express');
const requestsData = require('../data/request'); // נתונים של בקשות

class Repositories {

    constructor(data/*model*/) {
        this.data = data;
       
    }

    async getAll(query) {
        try {
            return await this.data;
        }
        catch (error) {
            console.log(error);
            throw Error('error getting the list of data');
        }
    }


    async get(id) {
        try {
            const item = await this.data.filter(elem => elem.id == id);
            if (!item && !item[0]) {
                const error = new Error('Item not found');

                error.statusCode = 404;
                throw error;
            }

            return item[0];
        } catch (errors) {
            throw errors;
        }
    }

 
    async update(id, data) {
        try {
            const item = await this.model.volunteerToRequest(id, data, { 'new': true });

            return new HttpResponse(item);
        } catch (errors) {
            throw errors;
        }
    }


async update(id, volunteerCode) {
    try {
        // חיפוש ועדכון של בקשת העזרה לפי קוד
        const updatedRequest = await this.model.findOneAndUpdate(
            { id: id }, // התנאי: מזהה בקשת עזרה
            { 
                $set: { 
                    statusName: Pending, // עדכון סטטוס
                    volunteerCode: volunteerCode // עדכון קוד מתנדב
                }
            },
            { new: true } // מחזיר את המסמך המעודכן
        );

        // אם הבקשה לא נמצאה
        if (!updatedRequest) {
            const error = new Error('Request not found');
            error.statusCode = 404;
            throw error;
        }

        return updatedRequest; // החזרת הבקשה המעודכנת
    } catch (error) {
        console.error(error);
        throw error; // זריקת השגיאה לטיפול ברמות גבוהות יותר
    }
}
    
async insert(newItem) {
    try {
        //const item = await this.model.create(data);
        this.data.push(newItem)
        item = newItem;//REMOVE THIS LINE is uding mongo
        if (item) {
            return new HttpResponse(item);
        }
        throw new Error('Something wrong happened');

    } catch (error) {
        throw error;
    }
}
}

module.exports = Repositories;

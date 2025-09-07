const Repositories = require('./Repositories');
const request = require('../data/request');

class RequestRepo extends Repositories {
    constructor() {
        super(request);
    }

        async getRequestById(id) {
            return request.find(request => request.id === parseInt(id));
        }
        async update(id, volunteerCode) {
            const requestIndex = this.data.findIndex(req => req.id === parseInt(id));
            if (requestIndex === -1) {
                return null; 
            }
            this.data[requestIndex].status = 'in-progress';  // עדכון הסטטוס
            this.data[requestIndex].volunteerCode = volunteerCode;  // עדכון קוד המתנדב
            return this.data[requestIndex];  // החזרת הבקשה המעודכנת
        }


    }   
module.exports = new RequestRepo();

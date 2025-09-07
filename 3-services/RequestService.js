
const request = require('../data/request');
const Service = require('./Service.js');
const repo = require('../4-repositories/RequestRepo.js')

class RequestService extends Service{
    constructor() {
        super(repo);
    }
  

    // פונקציה שמחזירה את כל בקשות העזרה
    async getAll(filters = {}) {
        let requests =await this.repo.getAll(filters);

        // סינון לפי קריטריונים
        if (filters.location) {
            requests = requests.filter(request => request.location === filters.location);
        }
        if (filters.status) {
            requests = requests.filter(request => request.status === filters.status);
        }
        if (filters.priority) {
            requests = requests.filter(request => request.priority === filters.priority);
        }

        return requests;
    }

    async getRequestById(id) {
        return this.repo.getRequestById(id);
    }
    

    async update(id, volunteerCode) {
        const request = await this.repo.getRequestById(id);
        if (!request) {
            throw new Error('Request not found');
        }
        request.status = 'in-progress';  // עדכן את הסטטוס
        request.volunteerCode = volunteerCode;  // עדכן את קוד המתנדב
        return request;  // החזר את הבקשה המעודכנת
    }
    
}



module.exports = new RequestService();

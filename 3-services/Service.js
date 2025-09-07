const requestRepo = require('../4-repositories/RequestRepo'); 
const repo = require('../4-repositories/VolunteerRepo')

class Service {
    constructor(repo) {
        this.repo = repo;
    }
    async getAll(query) {
        try {
            return await this.repo.getAll(query);
        }
        catch (error) {
            console.log(error);
            throw Error('error getting the list of data');
        }
    }
    async get(id) {
        try {
            const item = await this.repo.get(id);

            if (!item) {
                const error = new Error('Item not found');

                error.statusCode = 404;
                throw error;
            }

            return item;
        } catch (errors) {
            throw errors;
        }
    }
    
    async update(id, volunteerCode) {
        try {
            const updatedRequest = await this.repo.update(id, volunteerCode);
            return updatedRequest;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }



    async insert( firstName,
        lastName,
        phone,
        expertiseTypes,volunteerCode) {
        try {
            const item = await this.repo.insert(firstName,lastName,phone,expertiseTypes,volunteerCode);

            if (item) {
                return new HttpResponse(item);
            }
            throw new Error('Something wrong happened');

        } catch (error) {
            throw error;
        }
    }
}

module.exports = Service;
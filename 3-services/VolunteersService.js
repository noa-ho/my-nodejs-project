const Service = require('./Service.js');
const repo = require('../4-repositories/VolunteerRepo.js')

class VolunteersService extends Service {

     constructor() {
            super(repo);
     }
}

module.exports = new VolunteersService();
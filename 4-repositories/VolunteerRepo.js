const Repositories = require('./Repositories');
const request = require('../data/Volunteers');

class VolunteerRepo extends Repositories {
    constructor() {
        super(request);
    }
}
module.exports = new VolunteerRepo();

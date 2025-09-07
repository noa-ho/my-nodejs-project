//בקשות עזרה
module.exports = [
    {
        id: 1,
        location: 'Tel Aviv',
        description: 'Stuck on the road',
        contactPhone: '050-1234567',
        status: 'pending',
        numPeopleStuck: 3,
        priorityCode: 1,  
        volunteerCode: 2  
    },
    {
        id: 2,
        location: 'Jerusalem',
        description: 'Need medical help',
        contactPhone: '052-9876543',
        status: 'in-progress',
        numPeopleStuck: 2,
        priorityCode: 2,
        volunteerCode: 1
    },
    {
        id: 3,
        location: 'Haifa',
        description: 'Lost in the park',
        contactPhone: '053-2468102',
        status: 'completed',
        numPeopleStuck: 1,
        priorityCode: 3,
        volunteerCode: 3
    }
];

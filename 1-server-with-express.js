
const express = require('express');
const app = express();
const LocationsRouter = require('./2-routes/Locations.router');
const VolunteersRouter = require('./2-routes/Volunteers.router');
const StatusRouter = require('./2-routes/Status.router');
const PriorityRouter = require('./2-routes/Priority.router');
const RequestRoutes = require('./2-routes/Request.router');

require('dotenv').config();

const hostname = process.env.HOST_NAME || '127.0.0.1';
const port = process.env.PORT || 3000; 

// כאן הגדרת הנתיב ל-Request

app.use(express.json()); 
app.use('/api/Locations', LocationsRouter);
app.use('/api/Volunteers', VolunteersRouter);
app.use('/api/Status', StatusRouter);
app.use('/api/Priority', PriorityRouter);
app.use('/api/Request', RequestRoutes);  

app.listen(port, hostname, () => {
    console.log(`server is up in address http://${hostname}:${port}`);
});
//הרצה
//1.http://127.0.0.1:3001/api/Request
//2.http://127.0.0.1:3001/api/Request?location=Tel Aviv&status=pending&priorityCode=1
//3.http://127.0.0.1:3001/api/Request/2
//4.post-http://127.0.0.1:3000/api/Request/1/2
//5.http://127.0.0.1:3000/api/volunteers
//{  
//  "firstName": "",
  //  "lastName": "",
 //   "phone": "",
 //  "expertiseTypes": ["Medical", "Rescue"]
 //}

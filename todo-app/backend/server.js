//import dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

//call express() function to create application instance
//app is the main server object
const app = express();

//app.use(): attaches middleware (functions that run before route handlers)
//cors(): lets browsers connect from another domain (port)
//express.json(): automatically parses incoming JSON bodies and puts them in req.body
app.use(cors());
app.use(express.json());

//connect to MongoDB database names 'todoDB',
//running locally on port 27017 (default mongoDB port)
//if db doesn't exist yet, mongoDB will automatically create it when we insert data
mongoose.connect('mongodb://localhost:27017/todoDB');

//mongoose.Schema() defines what a record/document looks like in your collection
//{text:String} means each task has a text field/attribute that stores type String
//task because we are making a todo list
//mongoose.model('Task', schema) creates a model class:
// a constructor you use to CRUD data in the tasks collection
//NAMING RULE: mongoose.model('Task',...) maps to the 'tasks' collection (automatically pluralized)
const taskSchema = new mongoose.Schema({text:String});
const Task = mongoose.model('Task',taskSchema);

//GET route
//app.get(path, callback) defines a route handler for HTTP GET requests at /tasks
//the callback takes two parameters:
// req: request object (contains query params, headers, body, etc)
// res: response object (used to send data back)
//await Task.find() retrieves all documents/records from the tasks collection
//async means the function returns a Promise, waits for DB results
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
})

//POST route
//handles POST requests (create new data)
app.post('tasks', async (req, res) => {
    const task = new Task({text: req.body.text});
    await task.save();
    res.json(task);
})

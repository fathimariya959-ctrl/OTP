require('dotenv').config()
const express = require('express')
const Runserver = require("./Database/connection");
const cors = require('cors');
const router = require('./Routes/userRoutes');
const { connection, connect } = require('mongoose');

const app = express()


app.use(express.json())
app.use(cors())


//Routes
app.use('/api',router);

const PORT = process.env.PORT;

Runserver()

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})
const express = require('express');
const mysql = require('mysql')
const cors = require('cors')

const app = express ()
app.use(cors())

const db = mysql.createConnection({
    host: "localhost",
    user: 'root',
    password: '',
    database: 'm92_db'
})

app.get('/', (re, res) => {
    return res.json ("from backend");
})

app.get('/schedules', (req, res) => {
    const sql = "SELECT * FROM schedules"
    db.query(sql, (err, data)=> {
        if(err) return res.json(err);
        return res.json(data)
    })
})

app.get('/drivers', (req, res) => {
    const sql = "SELECT * FROM drivers"
    db.query(sql, (err, data)=> {
        if(err) return res.json(err);
        return res.json(data)
    })
})

app.listen(8081, ()=> {
    console.log('listening');
})
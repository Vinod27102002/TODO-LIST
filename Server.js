/* const express=require('express');
const cors=require('cors');
const app=express();
const mysql=require('mysql2');


app.use(cors());
app.use(express.json());

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    database:'todo'
})

db.connect((err)=>{
    if(err){
        console.log("Error connection to the database");
        return
    }
    console.log("Connected with database");
})

app.get('/',(req,res)=>{
    console.log('Default Route');
    db.query('select * from todoItems',(err,result)=>{
        if(err){
            console.log("error occured",err)
            return
        }
        console.log("Data: ", result);
        res.send(result);

    })
})

app.post('/add-item',(req,res)=>{
    console.log(req.body);
    
    db.query(`insert into todoItems(itemDescription) values('${req.body.text}')`,(err,results)=>{
        if(err){
            console.log("error occured",err)
            return
        }
        console.log("Created Successfully")

    })

    res.send("added succesfully!");
})

app.put('/edit-item',(req,res)=>{
    console.log('Line 54: ', req.body);
    db.query(`update todoItems set itemDescription="${req.body.itemDescription}" where ID=${req.body.ID}')`,(err,results)=>{
        if(err){
            console.log("error occured",err)
            return
        }
        console.log("Created Successfully")

    })
    res.send("Success");

    

})



app.listen(3000,()=>{
    console.log('server started running on port 3000')
}) */
const express = require('express');
const cors = require('cors');
const app = express();
const mysql = require('mysql2');

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'todo'
});

db.connect((err) => {
    if (err) {
        console.log("Error connection to the database");
        return;
    }
    console.log("Connected with database");
});

app.get('/', (req, res) => {
    console.log('Default Route');
    db.query('SELECT * FROM todoItems', (err, result) => {
        if (err) {
            console.log("error occured", err);
            return;
        }
        console.log("Data: ", result);
        res.send(result);
    });
});

app.post('/add-item', (req, res) => {
    console.log(req.body);

    db.query(
        `INSERT INTO todoItems(itemDescription) VALUES('${req.body.text}')`,
        (err, results) => {
            if (err) {
                console.log("error occured", err);
                return;
            }
            console.log("Created Successfully");
        }
    );

    res.send("added succesfully!");
});

app.put('/edit-item', (req, res) => {
    console.log('Line 54: ', req.body);

    // ⭐ FIXED SQL — removed unwanted "')"
    db.query(
        `UPDATE todoItems SET itemDescription="${req.body.itemDescription}" WHERE ID=${req.body.ID}`,
        (err, results) => {
            if (err) {
                console.log("error occured", err);
                return;
            }
            console.log("Updated Successfully");
        }
    );

    res.send("Success");
});

app.delete('/delete-item/:ID', (req, res) => {
    console.log("Delete Route Body:", req.params.ID);

    db.query(
        `DELETE FROM todoItems WHERE ID=${req.params.ID}`,
        (err, results) => {
            if (err) {
                console.log("error occured", err);
                return;
            }
            console.log("Deleted Successfully");
        }
    );

    res.send("Deleted Successfully!");
});

app.listen(3000, () => {
    console.log('server started running on port 3000');
});

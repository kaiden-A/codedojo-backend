import express from "express";
import morgan from 'morgan'



const app = express();
const PORT  = process.env.PORT || 3000;

app.use(morgan('dev'));
app.use(express.json())

let users = [
    {id : 1 , name : "kasim"},
    {id : 2 , name : "abu"},
    {id : 3 , name : "abdullah"}
]

app.get('/' , (req , res) => {
    res.json({message : "Hello World"})
})


//GET METHOD
//POST METHOD
//PUT METHOD
//DELETE METHOD


app.listen(PORT , () => console.log("Listening at PORT " + PORT));
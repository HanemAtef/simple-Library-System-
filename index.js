require("dotenv").config();
const express=require("express");
const mongoose=require("mongoose");
const app=express();
const port=process.env.PORT||3000;
app.use(express.json());

async function dbconnection(){
    try{
const url=process.env.URL;
await mongoose.connect(url);
console.log("connected");

    }
    catch(err){
        console.log(err);
        
    }
}
dbconnection();



//reqire models
const Author=require("./models/Author");
const Book=require("./models/Book");

//routes

//create author
app.post("/authors",async(req,res)=>{
try{

const{name}=req.body;
if(!name)
    {return res.status(400).json({
msg:"missing"
})}

console.log("created");
const author=await Author.create({
    name,
})
res.status(201).json({
    msg:"done",
    data:author
})
}
catch(err){
    console.log("err");
    
}
})


//create books
app.post("/books",async(req,res)=>{
    try{
const{title,author}=req.body;
if(!title||!author){
    return res.status(400).json({
        msg:"missing data"
    })
}

const book=await Book.create(
{    title,
    author}
)


res.status(201).json({
    msg:"created",
    data:book
})
    }
    catch(err){
        console.log(err);
        
    }
})


//get books with their author
app.get("/books",async(req,res)=>{
    try{
const{title,Author}=req.body
        const books=await Book.find().populate("author");
        res.status(200).json({
            msg:"done",
            data:books
        })
    }
    catch(err){
        console.log(err);
        
    }
})



app.listen(port,()=>{
    console.log("running");
    
})
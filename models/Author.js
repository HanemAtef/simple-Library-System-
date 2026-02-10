const mongoose=require("mongoose")
const authorSchem=new mongoose.Schema({
name: String

},{timestamps:true})


const Author=mongoose.model("Author",authorSchem);
module.exports=Author;
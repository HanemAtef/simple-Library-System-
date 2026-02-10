const mongoose=require("mongoose")
const bookSchema=new mongoose.Schema({

title:String,
author:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Author",
    required:true,
}





},{timestamps:true})
const Book=mongoose.model("Book",bookSchema);
module.exports=Book;
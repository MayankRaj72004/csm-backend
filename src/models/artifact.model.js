const mongoose = require('mongoose');

const artifactSchema = new mongoose.Schema(
    {
        title:String,
        description:String,
        createdBy:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
    },
    {timestamps:true},
);

//likes schema
const likeSchema = new mongoose.Schema(
    {
        
        user:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
    },
    {timestamps:true},
);

module.exports = mongoose.model("Artifact", artifactSchema);


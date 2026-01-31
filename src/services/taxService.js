import Tax from "../models/taxModel.js";

function getAllTaxes(){
    return Tax.find(); //ODM - find() matches with mongo find()
}

function getTaxById(id){
    return Tax.findById(id);
}

function createTax(data){
    console.log("my Data: ",data);
    return Tax.create(data);
}

export default {
  getAllTaxes,
 getTaxById,
 createTax
}
import mongoose from 'mongoose';
const taxSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        ref: 'User' //Assuming there is a User model with 'name' as a unique field
    },
    annualIncome: {
        //type: mongoose.Types.Decimal128
        type: Number,
        required: true
    },
    projectedTax: {
        //type: mongoose.Types.Decimal128
        type: Number,
        required: true
    },
    dateOfRegistration: {
        type: Date,
        default: Date.now
    },
    dateOfUpdation: {
        type: Date,
        default: Date.now
    },
    status: {
        type: Number,
        enum: [0, 1],
        default: 1
    }
});
// Optional 1: Automatically update `dateOfUpdation` on save
taxSchema.pre('save', function(next){
    this.dateOfUpdation=new Date();
next();
});

const Tax = mongoose.model('tax', taxSchema); // 'Tax' will be converted into taxes collection
//Singular will be converted in to a plural form
export default Tax;
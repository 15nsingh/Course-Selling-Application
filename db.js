const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const objectId = Schema.Types.ObjectId;

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})


const adminSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
})

const courseSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    price: {
        type: Number,
        required: true
    },
    imageUrl: {
        type: String,
        required: true
    },
    creatorId: {
        type: objectId,
        ref: "Admins",
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const purchaseSchema = new Schema({
    userId: {
        type: objectId,
        required: true,
        ref: "Users"
    },
    courseIds: [{
        type: objectId,
        ref: "Courses"
    }]
})

const User_model = mongoose.model('Users', userSchema)
const Admin_model = mongoose.model('Admins', adminSchema)
const Course_model = mongoose.model('Courses', courseSchema)
const Purchase_model = mongoose.model('purchase', purchaseSchema)

module.exports = { User_model, Admin_model, Course_model, Purchase_model}
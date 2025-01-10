const mongoose = require('mongoose');

// Admin schema for platform administrators
const adminsSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: String
    },
    department: {
        type: String
    },
    displayPic: {
        type: String,
        default: ""
    },
    coverPic: {
        type: String,
        default: ""
    },
    bio: {
        type: String,
        default: ''
    }
});

const admins= mongoose.model('admins', adminsSchema);
module.exports = admins;
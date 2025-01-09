const mongoose = require('mongoose');

// User schema for storing user profile data
const usersSchema = mongoose.Schema({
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
    contactList: [{
        type: String
    }],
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

const users= mongoose.model('users', usersSchema);
module.exports = users;
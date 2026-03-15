const mongoose = require('mongoose');
const Group = require('./group.models');
const Entry = require('./entry.models');

const userSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
    minLength: 2
  },
  userName: {
    type: String,
    required: true,
    minLength: 3,
    unique: true
  },
  parentEmail: {
    type: String
  },
  age: {
    type: Number,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  balance: {
    type: Number,
    default: 0
  },
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: Group
  },
  bio: {
    type: String,
   
    default: ""
  },
  profileImg: {
    type: String,
    default: function () {
      const r = Math.floor(Math.random() * 22) + 1;
      return `/src/assets/avatars/avatar (${r}).png`;
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

userSchema.virtual('entries', {
  ref: 'Entry',
  localField: '_id',
  foreignField: 'author'
});

module.exports = mongoose.model('User', userSchema);

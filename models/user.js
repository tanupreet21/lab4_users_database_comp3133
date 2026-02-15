const mongoose = require("mongoose");
const emailRegex = /^\S+@\S+\.\S+$/;
const cityRegex = /^[A-Za-z ]+$/;
const zipcodeRegex = /^\d{5}-\d{4}$/;
const phoneRegex = /^\d-\d{3}-\d{3}-\d{4}$/;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "name cannot be empty"],
    trim: true,
  },
  username: {
    type: String,
    required: [true, "Username cannot be empty"],
    minlength: [4, "username must be atleast 4 characters"],
    maxlength: [100, "username must be less than 100 characters"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email cannot be empty"],
    trim: true,
    lowercase: true,
    minLength: [5, "Email must be atleast 5 characters"],
    maxLength: [50, "Email cannot be more than 50 characters"],
    match: [emailRegex, "Incorrect format for email"],
    unique: true, //unique doesn't act as a validator
  },
  address: {
    street: {
      type: String,
      required: [true, "Street in address cannot be empty"],
      trim: true,
    },
    suite: {
      type: String,
      required: [true, "Suite in address cannot be empty"],
      trim: true,
    },
    city: {
      type: String,
      required: [true, "City in address cannot be empty"],
      match: [cityRegex, "City can only contain letters and spaces"],
      trim: true,
    },
    zipcode: {
      type: String,
      required: [true, "Zipcode cannot be empty"],
      match: [zipcodeRegex, " Zipcode must be in format 12345-1234"],
      trim: true,
    },
    geo: {
      lat: {
        type: String,
        required: [true, "Latitude is required"],
        trim: true,
      },
      lng: {
        type: String,
        required: [true, "Longitude is required"],
        trim: true,
      },
    },
  },
  phone: {
    type: String,
    required: [true, "Phone number cannot be empty"],
    match: [phoneRegex, "Phone number must be in format 1-123-123-1234"],
    trim: true,
  },
  website: {
    type: String,
    required: [true, "Website cannot be empty"],
    validate: {
      validator: function (v) {
        return /^https?:\/\/.+/i.test(v);
      },
      message: "Website must start with http or https",
    },
    trim: true,
  },
  company: {
    name: {
      type: String,
      required: [true, "Company name cannot be empty"],
      trim: true,
    },
    catchPhrase: {
      type: String,
      required: [true, "catchPhrase for Company cannot be empty"],
      trim: true,
    },
    bs: {
      type: String,
      required: [true, "bs for Companycannot be empty"],
      trim: true,
    },
  },
});

userSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model("User", userSchema);

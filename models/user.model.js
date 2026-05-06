import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
  },
  {
    timestamps: true,
  },
);

//Hash password before saving the user
userSchema.pre("save", async function () {
  if (!this.isModified("password"));

  this.password = await bcrypt.hash(this.password, 10);
});

// compare password for logged in user
userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};


// generate access token for user
userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      id: this._id,
      email: this.email,
    },
    process.env.JWT_ACCESS_TOKEN_SECRET,
    {
      expiresIn: "15m",
    },
  );
};


// generate refresh token for user
userSchema.methods.generateRefreshToken = function() {
  return jwt.sign(
    {
      id: this._id
    },
    process.env.JWT_REFRESH_TOKEN_SECRET,
    {
      expiresIn: '7d'
    }
  )
}



const User = mongoose.model("users", userSchema);

export default User;

import mongoose from "mongoose";
import bcrypt, { compare } from "bcrypt";
import { createToken } from "../services/authentication.js";

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  const user = this;
  if (!user.isModified("password")) return next();
  try {
    const saltRounds = 10;
    const hash = await bcrypt.hash(user.password, saltRounds);
    user.password = hash;
    next();
  } catch (err) {
    next(err); // Pass error to Mongoose
  }
});

userSchema.static("matchPasswordAndGenerateToken", async function (email, password) {
  const user = await this.findOne({ email });
  if (!user) throw new Error("user not found");
  const isMatch = await bcrypt.compare(password, user.password);
  if (isMatch == false) throw new Error(" incorrect password ");
  const token = createToken(user);
  return  token ;
});

export const User = mongoose.model("User", userSchema);

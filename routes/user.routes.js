import { Router } from "express";
import { User } from "../model/User.model.js";
export const userRoute = Router();

userRoute.get("/signin", (req, res) => {
  return res.render("signin");
});

userRoute.get("/signup", (req, res) => {
  return res.render("signup");
});

userRoute.post("/signup", async (req, res) => {
  const { fullname, email, password } = req.body;
  const user = await User.create({
    fullname,
    email,
    password,
  });
  return res.redirect("/");
});

userRoute.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  try {
    const token = await User.matchPasswordAndGenerateToken(email, password);
    return res.cookie("token", token).redirect("/");
  } catch (error) {
    return res.render("signin", {
      error: "incorrect email or password",
    });
  }
});

userRoute.get("/logout", async (req, res) => {
  res.clearCookie("token").redirect("/");
});

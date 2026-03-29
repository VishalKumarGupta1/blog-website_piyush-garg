import express from "express";
import path from "path";
import { userRoute } from "./routes/user.routes.js";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import { checkForAuthenticationCookies } from "./middlewares/authemtication.middleware.js";
import { blogRoute } from "./routes/blog.js";
import { Blog } from "./model/blog.model.js";

const app = express();

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.urlencoded({ extended: true })); // for form data
app.use(express.json()); // for JSON bodies
app.use(cookieParser());
app.use(checkForAuthenticationCookies("token"));
app.use(express.static(path.resolve("./public")));

app.get("/", async (req, res) => {
  const allblogs = await Blog.find();
  res.render("home", {
    user: req.user,
    blogs: allblogs,
  });
});
app.use("/user", userRoute);
app.use("/blog", blogRoute);

mongoose
  .connect(
    "mongodb+srv://vishal-task:Vishal%40123456@cluster0.xgaay0p.mongodb.net/blogify-piyushGarg"
  )
  .then((e) => console.log("db connected"));

app.listen(8000, (err, res) => {
  console.log("server started ");
});

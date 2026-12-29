import express from "express";
import { register, login, forgotPassword, resetPassword } from "../controllers/authController.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/forgot-password", forgotPassword);
authRouter.post("/reset-password", resetPassword);

authRouter.get("/test", (req, res) => {
  res.send("Test route works");
});

// authRouter.post("/register", (req, res) => {
//   res.status(200).json({ message: "Register route is working!" });
// });

export default authRouter;

// import express from "express";

// const authRouter = express.Router();

// authRouter.get("/test", (req, res) => {
//   res.send("Test route works");
// });

// authRouter.post("/forgot-password", (req, res) => {
//   res.json({ message: "Forgot password route works" });
// });

// export default authRouter;
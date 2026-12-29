import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// routers
import userRouter from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js"
import adminRouter from "./routes/admin.routes.js";
import authRouter from "./routes/auth.routes.js";
import followRouter from "./routes/follow.routes.js";



const PORT = process.env.PORT || 8002;

const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(cors());
app.use(express.json());
app.get("/", (req, res) =>{
    res.send("Backend is working");
});

app.get("/test-server", (req, res) => {
  res.send("Main server is working!");
});

app.use("/uploads", express.static("uploads"));

app.use("/api/v1/users", userRouter);

app.use("/api/v1/posts", postRoutes);

app.use("/api/v1/admin", adminRouter);

app.use("/api/v1/auth", authRouter);

app.use("/api/v1/follows", followRouter);


// app.listen(PORT, ()=>{console.log(`Server is running on PORT: ${PORT}`)})

mongoose.connect(process.env.MONGODB_URI)
.then(()=>{console.log("Connected to MongoDB Atlas");
  app.listen(PORT, ()=>{console.log(`Server is running on PORT: ${PORT}`)});
})
.catch((err)=> {console.error("Something went wrong while connecting to MongoDB", err.message);
  process.exit(1);})
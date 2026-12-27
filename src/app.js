import express from 'express';
import authRouter from "./routes/auth.routes.js";

const app =express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use((req, res, next) => {
    console.log("Method:", req.method);
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Body:", req.body);
    next();
});

// Authentication routes
app.use("/api/auth", authRouter);


app.get('/',(req,res)=>{
    res.status(200).json({
        success: true,
        message: "URL Shortener & Click Analytics API is running"
    });
});


export default app;
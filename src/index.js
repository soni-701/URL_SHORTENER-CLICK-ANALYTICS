import dns from "node:dns";

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);


import dotenv from 'dotenv';
import app from "./app.js";
import connectDB from './config/db.js';


dotenv.config({
    path:'./.env'
});

const PORT = process.env.PORT || 5000;

connectDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running at port: ${PORT}`);
    });
})
.catch((error) => {
    console.log("Database connection error:", error);
});
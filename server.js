import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import router from "./routes/orderRoutes.js";


const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", router);

app.get('/',(req,res) =>{
    console.log("res")
   res.send("hellow")

})

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
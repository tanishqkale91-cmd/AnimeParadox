import express from "express"
import { configDotenv } from "dotenv"
configDotenv()
const app = express()

app.get('/health', function(req,res){
    res.status(200).send("Health Check")
})

export default app
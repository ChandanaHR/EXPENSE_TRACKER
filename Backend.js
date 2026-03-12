const express = require("express")
const cors = require("cors")
const app = express();
app.use(cors());
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("Welcome to Calculate your expenses")
})
const port = 5000
app.listen(port,()=>{
    console.log("Server running on port 5000")
})
// Explanation of the above code
// Cors:
// cors is a middleware package.
// It allows Cross-Origin Resource Sharing.
// cors allows communication between react and node backend
const app = express();
  // express() creates a new Express application.
  //   app represents your web server.
// app.use(cors()) is used to register middleware.
// app.use(express.json()) This middleware converts incoming JSON request data into JavaScript objects.
//without express.json() server can't read request body, with express.json() server can read request body (req.body)

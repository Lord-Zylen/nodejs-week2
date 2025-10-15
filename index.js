const express = require("express");
const path = require("path");
app = express();
const PORT = 3003;

//serving static



//middleware
const lagger =(req, res, next)=>{
    console.log("middleware is working")
    next()
}

// get login page

const login = ("/login",  (req, res)=>{
    res.sendFile(path.join(__dirname, "public", "login.html"))

})

const welcome =("/welcome", (req, res) =>{
    res.sendFile(path.join(__dirname, "public", "welcome.html"))
})

const home = (req, res) =>{
    res.sendFile(path.join(__dirname, "public", "homePage.html"))
}


app.use("/welcome", welcome)
app.use("/login", login)
app.use("/",lagger, home )

app.listen(PORT, ()=>{
    console.log("Server running smoothly")
})
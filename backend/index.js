
const express = require("express")
const cors = require("cors")

const add = express()

add.use(cors())

add.listen(3000, function () {
    console.log("Port Running 3000...")
})

// Middleware function

add.use(express.json())

add.use(express.urlencoded({ extended: true }))

// Mock Login Details

var email = "admin@gmail.com"
var password = "123456"

// POST METHOD

add.post("/login", function (req, res) {

    if (req.body.email === email && req.body.password === password) {
        res.json({
            success: true,
            message: "Login Successfully"
        })
    }
    else {
        res.json({
            success: false,
            message: "Invalid Email or Password"
        })
    }

})

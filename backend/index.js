
const express = require("express")
const cors = require("cors")

const add = express()

add.use(cors())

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

add.get("/", function (req, res) {
    res.json({
        success: true,
        message: "Backend API is running"
    })
})

if (require.main === module) {
    const port = process.env.PORT || 3000
    add.listen(port, function () {
        console.log(`Server running on port ${port}`)
    })
}

module.exports = add

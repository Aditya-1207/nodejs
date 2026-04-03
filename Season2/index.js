const express = require("express");
const {userAuth, validaateUserCredential,adminAuth} = require("./middlewares/auth")

//Start a server instace
const app = express();

//Create a server
app.listen("1207",()=>{
    console.log("Server is listening on 1207");
});

//Tutorial 1: Request handlers
// app.get("/profile",(req,res)=>{
//     res.send({firstName:"Aditya",lastName:"Dhar"});
// });

// app.post("/profile",(req,res)=>{
//     res.send("Profile created successfully")
// });

// app.put("/profile",(req,res)=>{
//     res.send("Profile updated successfull")
// });

// app.delete("/profile",(req,res)=>{
//     res.send("Profile deleted successfully")
// });

// app.use("/",(req,res) =>{
//     res.send("This is from parent request handler");
// });

//Tutorial 2: Introdcution to sequenceof route handlers and Next()
// app.get("/profile",
//     [(req,res,next)=>{
//             console.log("Into GET Profile API");
//         //    res.send({firstName:"Aditya",lastName:"Kulkarni"});
//         next();
        
//         },
//         (req,res)=>{
//             console.log("This is inside arrat 2nd route");
//             res.send("This is inside array 2nd route");
//         }
//     ],
//     (req,res,next)=>{
//         console.log("Into second function outside array");
//        res.send("This comes from second block");
//        //next();
//     }
// );

//Tutorial 2: Middlewares
//Middlewares are the route handlers whihc handle the internal API logic and DO NOT cater to user requests
//Example: Authentication of user while accessing /getProfile is a middleware while API /getProfile is a route handler

//User API
app.get("/getUserData",userAuth,(req,res)=>{
    res.send("All user data is fetched");
})
//User login
app.get("user/login",(req,res)=>{
    res.send("Welcome to app!. Please login with userid and password")
})
//Post API
app.post("/user/login/validateUser",validaateUserCredential,(req,res)=>{
    res.status(200).send("User logged in successfully!")
})
//Admin API
app.post("/adminDashboard",adminAuth,(req,res)=>{
    res.status(200).send("Welcome to Admin Dashboard!")
})



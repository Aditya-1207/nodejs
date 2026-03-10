const fs = require("fs");
const crypto = require("crypto");

process.env.UV_THREADPOOL_SIZE = 4;

crypto.pbkdf2("PASSWORD","salt",100000,64,"sha512",(err,key)=>{
    console.log("The first password is hashed"+key);
});


crypto.pbkdf2("PASSWORD","salt",1000000,64,"sha512",(err,key)=>{
    console.log("The second password is hashed"+key);
});



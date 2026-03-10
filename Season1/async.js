const fs = require("fs");

let a  = 545;
let b = 8666;

function multiply(a,b) {
    return a*b;
}


fs.readFileSync("./text.txt","utf-8");

const c = multiply(a,b);
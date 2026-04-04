const userAuth = function(req,res,next){
    const userToken = "xyz";
    const inputToken = req.headers.token;
    if(inputToken=== userToken){
        next();
    } else{
        res.status(401).send("Authentication failed");
    }
}

const validaateUserCredential = function(req,res,next){
    const userName = req.headers.username;
    const pass = req.headers.pass;

    //console.log("username is "+username+" and pass is "+pass)
    
    if(userName==="Aditya" && pass==="1234") {
        next();
    } else {
        res.status(403).send("Please enter correct username/password");
    }
}

const adminAuth = function(req,res,next){
    const adminName = req.headers.username;
    const pass = req.headers.pass;
    
    if(adminName==="Aditya" && pass==="1234") {
        next();
    } else {
        res.status(403).send("Please enter correct username/password");
    }
};
module.exports = {
    userAuth,
    validaateUserCredential,adminAuth
}
const fs = require("fs");

setImmediate(() => {
    console.log("This is from 1st setImmediate");
});

setTimeout(()=>{
    console.log("This is from 1st timeout");
},0)

fs.readFile("./text.txt",()=>{
    setImmediate(() => {
        console.log("This is from 2nd setImmediate");
    });

    setTimeout(()=>{
        console.log("This is from 2nd timeout");
    },0);

    process.nextTick(()=>{
        process.nextTick(()=>{
            console.log("This is from 2nd process.nextTick");
            setImmediate(()=>{
                console.log("This is from 3rd setImmediate");
            });

            setTimeout(()=>{
                console.log("This is from 3rd timeout")
            },0);

            Promise.resolve().then(()=>{
                console.log("Promise is resolved");
            })
        });
        console.log("This is from 1st process.nextTick");
    })
})
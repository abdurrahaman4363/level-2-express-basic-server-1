const fs = require("fs")
//reading a file text
const readText = fs.readFileSync("./text/read.txt","utf-8")
// console.log(readText);
// writting a file
const writtingSomeThing = "hello world";
fs.writeFileSync("./text/write.txt",writtingSomeThing)

// asynchronously handle file system
// reading file asynchronously 
fs.readFile("./text/write.txt","utf-8",(err,data)=>{
    if(err){
        throw new Error("File handling problem")
    }else{
        console.log(data);
        // writting file asynchronously
        fs.writeFile("./text/asynWrite.txt",data,"utf-8",(err)=>{
            if(err){
                throw new Error("asynchronou file writting")
            }
        })
    }
})
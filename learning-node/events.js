const EventEmitter = require("events") // events class
const myEmitter = new EventEmitter() // create event instance 

// event listener
myEmitter.on("birthday",(name)=>{
    console.log(`HAPPAY BIRTHDAY ==> ${name}`);
})

myEmitter.on("birthday",(gift)=>{
    console.log("I will send you a gift",gift);
})

// event emit or create
myEmitter.emit("birthday","RAHAMAN")
// event ke emit korbe --> event listener listen korbe --> callback function execute hobe
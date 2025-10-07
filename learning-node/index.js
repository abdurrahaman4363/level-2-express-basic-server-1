// local modules
const {add,a} = require("./local-1")
const {add:add2,a:a2} = require("./local-2")

const result1 = add(a,3)
const result2 = add2(a2,3,1)
console.log(result1);
console.log(result2);

// built in modules --> install korte hobe na karon node js by default provide kore
const path = require("path")
console.log("dirname ==> ",path.dirname("D:/webdev recap/level-2-frontend/level-2-mongodb/module-3/learning-node/index.js"));
console.log("base name ==> ",path.basename("D:/webdev recap/level-2-frontend/level-2-mongodb/module-3/learning-node/index.js"));


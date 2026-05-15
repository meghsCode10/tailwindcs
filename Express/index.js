const express = require("express");
const app = express();

let port = 8080;

app.listen(port,()=>{
    console.log(`app listening on port ${port}`);
})

app.get("/",(req,res)=>{
    res.send("this is the root path");
})

// app.get("/:username",(req,res)=>{
//    let {username,id}=req.params;
//     let htmlStr = `<h1>This account belongs to @${username}</h1>`;
//     res.send(htmlStr);
// });

app.get("/search",(req,res)=>{
    let {q}= req.query;
    if(!q){
        res.send("no search query");
    }
    res.send(`These are the result for : ${q}`)
});

// app.get("/",()=>{
//     console.log("this is the root path");
// })

// app.get("/",()=>{
//     console.log("this is the root path");
// })
// app.get("/apple",()=>{
//     console.log("this is the apple path");
// })
// app.get("/banana",()=>{
//     console.log("this is the banana path");
// })
// app.get("*",()=>{
//     console.log("this is path doesn't exist");
// })

// app.use((req,res)=>{
//     console.log("request incoming");
//     // res.send("this is basic response");
//     let code = "<h1>Fruits</h1><ul><li>Apple</li><li>Orange</li></ul>";
//     res.send(code);
    
// })
const express = require("express");
const users = require("./MOCK_DATA.json");

const app = express();
const port = 8000;

//middleware
app.use(express.urlencoded({extended : false}));

app.use((req,res,next)=>{
  console.log("hello from middle ware 1");
  next();
})

app.use((req,res,next)=>{
  console.log("hello from middle ware 2");
  next();
})

app.get('/users',(req,res)=>{
    const html = `
    <ul>
    ${users.map(user => `<li>${user.first_name}</li>` ).join("")}
    </ul>

    `;
    res.send(html);
});


app.get("/api/users",(req,res)=>{
    return res.json(users);
});

app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
  })
  .patch((req, res) => {
     return res.json({status : "pending"});
  })
  .delete((req, res) => {
    return res.json({status : "pending"});
  });

app.post("/api/users",(req,res)=>{
    const body = req.body;
    console.log("body",body);
    return res.json({status : "pending"});
});

// app.patch("/api/users/:id",(req,res)=>{
//     return res.json({status : "pending"});
// });

// app.delete("/api/users/:id",(req,res)=>{
//     return res.json({status : "pending"});
// });


app.listen(port, () => console.log(`server started at port ${port}`));

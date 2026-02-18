const express = require('express');
const app = express();

app.get('/welcome/:username', (req,res)=>{

    const user = req.params.username; //route parameters - for dynamic user details found
    const role = req.query.role;   //query parameters - for adding additonal info

    res.send(`<h1>Welcome my bro ${user}, your role is ${role}.</h1>`);
})

app.listen(3000,()=>{console.log('Server is strat on 3000 port')});
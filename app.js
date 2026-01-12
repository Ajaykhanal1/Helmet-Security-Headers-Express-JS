const express = require('express');
const cors = require('cors');
const app = express();
const helmet = require('helmet');
app.use(helmet());

app.use(cors());        // allow all origin..

app.get('/',(req,res)=>{
    res.send("Using helmet helps to secure our site.")
});

app.listen(3000);
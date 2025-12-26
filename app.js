const express = require("express");
const app = express();

app.use(express.urlencoded({extended: true}));

app.get("/", (req, res) =>{
    res.sendFile(__dirname+"/calc.html");
});

app.post("/", (req, res) => {
    const num1 = req.body.num1;
    const num2 = req.body.num2;

    const op = req.body.op;

    let result;

    function add(num1,num2){
        return num1+num2;
    }
    function subs(num1,num2){
        return num1-num2;
    }
    function multiple(num1,num2){
        return num1*num2;
    }
    function divide(num1,num2){
        return num2 !== 0 ? num1/num2 : "Cannot divide by Zero";
    }

    switch(op){
        case "add":
            result = add(num1,num2);
            break;
        case "subs":
            result = subs(num1, num2);
            break;
        case "multiple":
            result = multiple(num1, num2);
            break;
        case "divide":
            result = divide(num1,num2);
            break;
        
        default:
                result = "Invalid Opration";
    }

    res.send("Answer is :"+result);
});

app.listen(3000, ()=>{
    console.log("APP IS UP AND RUNNING ON PORT 3000!!!");
});
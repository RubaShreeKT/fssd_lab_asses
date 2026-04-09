import {IExpense,BasicExpense,BusinessExpense,transaction} from "./ExpenseModule.js"

let users:any=[];
let e1=new BasicExpense(1,5000,"market",["13-03-1026","purchased things"])
let e2=new BusinessExpense(2,58000,"materials",["25-01-2026","made a huge purchase on materials"],7000)
users.push(e1)
users.push(e2)

function calculateTotalExpenses(expenses:any){
let total=0;
for(let i=0;i<users.length;i++){
   total+=users[i].amount;
}
return total
}
for(let i=0;i<users.length;i++){
    console.log("id:"+users[i].id)
    console.log("amount:"+users[i].amount)
    console.log("category:"+users[i].category)
    console.log("date:",users[i].transaction[0])
    console.log("date:",users[i].transaction[1])
}
console.log("Total amount:"+calculateTotalExpenses(users))
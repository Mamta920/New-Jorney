// console.log(new Date(8.64e15).toString())
// //node 07_datesJs.js
// console.log(new Date(8.64e15 + 1).toString());

let myDate=new Date()
// console.log(myDate.toString())
// console.log(myDate.toDateString())
// console.log(myDate.toLocaleDateString())
// console.log(typeof myDate)

// let myCreatedDate=new Date(2026,11,28)
//let myCreatedDate=new Date(2026,11,28,5,30,0)
let myCreatedDate=new Date("01-14-2026")
//  console.log(myCreatedDate.toString())
//console.log(myCreatedDate.toLocaleString())

let myTimeStamp=Date.now()
// console.log(myTimeStamp)
// console.log(myCreatedDate.getTime())

//console.log(Math.floor(Date.now()/1000))//this is used to get the current timestamp in seconds

let newDate=new Date()
console.log(newDate)
// console.log(newDate.getMonth()+1)//this is used to get the current month (0-11) so we add 1 to get the actual month
// console.log(newDate.getDate())
// console.log(newDate.getDay())
// console.log(newDate.getFullYear())

newDate.toLocaleString('default',{
    weekday:'long'
})//this is used to get the current day of the week




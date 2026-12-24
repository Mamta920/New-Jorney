// const score=100
// //console.log(score)

// const isLogedIn=true
// const outsideTemp=null
// let userEmail;

// const id=Symbol('123')
// const anotherId=Symbol('123')
// //console.log(id===anotherId)

// const bigNumber=9007199254740991n//this is a big integer

// const  myFunction=function(){
//  console.log("hello dear");
// }
// console.log(typeof myFunction);

// ***************satck(primitives) , heap(non-primitives)***************
let myYoutubename="Codevolution"
let anotherName=myYoutubename
anotherName="chaiaurcode"
console.log(anotherName)
console.log(myYoutubename)

let user1={
    emailid:"user@example.com",
    upi:"user@ybl"
}
let user2=user1
user2.emailid="newuser@example.com"
console.log(user1.emailid)
console.log(user2.emailid)
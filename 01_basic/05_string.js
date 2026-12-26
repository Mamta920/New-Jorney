const name="trisha"
const repoCount=5
// console.log(name+repoCount) this is old way of concatenation or we can say not good
// we use pactic
//node 05_string.js
// console.log(`Hello ${name} you have ${repoCount} repo`)

const gameNew=new String("Trisha")
// console.log(gameNew[0])
// console.log(gameNew.__proto__)

// console.log(gameNew.length)
// console.log(gameNew.toUpperCase())
// console.log(gameNew.charAt(2))
// console.log(gameNew.indexOf('i'))

// const newString=gameNew.substring(0,4)
// console.log(newString)

// const anotherString=gameNew.slice(-5,4)
// console.log(anotherString)

const url="https://www.youtube.com/channel/UCWv7vMbMWH4%50V0ZXdmDpPBA"
console.log(url.replace('%50','-'))
console.log(url.includes('trisha'))
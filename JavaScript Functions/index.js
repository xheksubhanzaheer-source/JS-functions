function nice(name) {

console.log("Hey" + name + "you are nice!")
console.log("Hey" + name + "you are nice!")
console.log("Hey" + name + "you are very nice!")
console.log("Hey" + name + "you are good!")
console.log("Hey" + name + "are very good!")

nice("Sheikh")

nice("Subhan") 
}

function sum(a, b ,c=3) {
    //  console.log(a + b)
    return a + b + c;
    
}


result1= sum(3, 2)
result2= sum(3, 5)
result3= sum(3, 8 ,1)

console.log("The sum of these numbers is: ",result1)
console.log("The sum of these numbers is: ",result2)
console.log("The sum of these numbers is: ",result3)



const func1=(x) => {
    console.log("Hello", x)
}
func1(22);
func1(28);
func1(25);
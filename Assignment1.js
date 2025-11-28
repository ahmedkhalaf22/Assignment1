// Part 1: Coding Questions


// 1-

/* let num = "123"
console.log(Number(num)+7); */





// -2

/* let input = ""

if(Boolean(input)==false){
    console.log("invalid");
    
}
else{
    console.log("valid");
    
} */


// -3

/* for(i=1;i<10 ; i++){
    if( i % 2==0){

        continue
        
        
    }
    console.log(i);
} */

    
// -4

/* let numbers = [1,2,3,4,5]

let even= numbers.filter(function(x){
    
    return x % 2 ==0
        
    
})
console.log(even);
 */

// 5-

/* let arr1 = [1,2,3]
let arr2 = [4,5,6]

let arr3=[...arr1,...arr2]

console.log(arr3); */

// 6-

/* let day = 1

switch(day){
    case 1:
        console.log("saturday");
        break;
    case 2:
        console.log("sunday");
        break;
    case 3:
        console.log("monday");
        break;
    case 4:
        console.log("tuesday");
        break;
    case 5:
        console.log("wednesday");
        break;
    case 6:
        console.log("Thursday");
        break;
    case 7:
        console.log("Friday");
    default:
        console.log("wrong input");
        
            
        
} */


// 7-

/* let arr =["a", "ab", "abc","aaaa"]

const length=arr.map(function(x){
    return x.length
})

console.log(length); */



// 8-

/* function divde(x){
  
    
    if(x%3==0 && x%5==0){
        console.log("Divisible by both");
        
    }else{
        console.log("invalid number");
        
    }
}

divde(15) */


// 9-

/* const square = (x)=>{
    
    return x*x
}

console.log(square(5));
 */



// 10-

/* function test(person){
    const{ name, age }=person

    console.log(`${name} is ${age} years old `);
    
}
test({name:"ahmed",age:25})   */

// 11-

/* function sum(...numbers){
    
    let total= numbers.reduce(function(total,current){
        return total+current
    },0)
    
return total
}

console.log(sum(10,30,55,10)); */

// 12-


/* function test(){

    return new Promise((resolve,reject)=>{
    setTimeout(() => {
        resolve("success")
    },3000)
    
        
    });
}

async function run() {
    let message=await test()
    console.log(message);
    
    
}

run() */

// 13-



/* function getmax(...nums){
    let maxNum=Math.max(...nums)
    return maxNum
}

console.log(getmax(1,5,7,10)); */




// 14-

/* 
function getKeys(obj) {
    return Object.keys(obj);
}

const person = { name: "John", age: 30 };
console.log(getKeys(person));
 */




// 15-


/* function getwords(input){
    
   let words= input.split(" ")
  return words
   
}

console.log(getwords("my name is ahmed"));
 */



// -------------------------------------------------------------------------------------------


// B. Part 2: Essay Questions


// 3- 


/* ==  compare only with value 
   === compare with value and datatype at the same time */




// 4-


/* تستخدم للتعامل مع الاخطاء في الكود  
يتم وضع الكود في ال try 

-يتم وضع الكود الذي سوف يتم تنفيذه في حاله وجود  خطأ في cathch

Why It Is Important in Async Operations

لان من غيرها مش هتقدر تمسك ال error 
وهيسبب مشكله في البرنامج


*/





// 5-
/* conversion:تحويل الداتا من نوع لاخر يدويا 

example

let num="55"

console.log(Number(num))

Coercion: تحويل الداتا من نوع لاخر ضمنيا من الجافاسكريبت 

example

console.log("10"-5)
*/

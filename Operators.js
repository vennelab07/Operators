//question-1
console.log("9" > "100");  //true:Because both are of String datatypes and first we check 9>1 and therefore true
console.log(9 > "100");   //false:Because 9 is not greater than 100 since datatypes are different    
console.log("5" == 5 && "5" === 5);//false:Beacuse in && operator both conditions should satisfied but only one condition is satisfied
console.log(null == 0);//false:Because 0 is a falsy value        
console.log(undefined == null);//true:Because loose equality considers both undefined and null as equal
//question-2
//'a=+b' assigns positive 'b' to 'a'
//question-3
let a = 5;
console.log(a == "5");//true
//Section-2
//question-1
console.log(0 && "hello");//0:Because in && operator first it checks the first condition and 0 is a falsy value therefore it prints 0 value
console.log("world" || 0);//true:Because in || operator atleast any one condition is satisfied it prints the output that is "world"(truthy value)  
console.log(null || undefined && "JS");//false:Because all are falsy values
console.log(" " && 55 && [] && "done");//done:all are truthy values
//question-2
console.log(true && false);//false:Because in && operator both conditions should satisfy 
//section-3
//question-1
let x = 10;
console.log(x += 5);//15
console.log(x_ = 3);//12
console.log(x *= 2);//24
//question-3
let a_1 = 4, b_1 = "6", c_1 = 2;
console.log(a_1 + b_1 * c_1);//16
//question-4
let a_2 = 4, b_2 = "6", c_2 = 2;
console.log((a_2 + b_2) * c_2);//96
//question-5
let a_3 = 4, b_3 = "6", c_3 = 2;
console.log(a_3++ + --c_3 + b_3);//56

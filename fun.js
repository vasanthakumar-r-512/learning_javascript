//IIFE 
(()=>{
    console.log("hi da boy")
})
();
//anonyms function
let s=function(){
    console.log("hi i am")
}
s();
//named function
function adds(a,b){
    return(a+b);
}
console.log(adds(10,20));
//nested function
function cal(a,b){
    let c=a,d=b;
    function add(c,d){
        return(c+d);
    }
    console.log(add(c,d));

}
cal(1,2);
//named function 
function me(){
    console.log("vasanth");
}
me();
//by using single value
let add=(n)=>n+10;
console.log(10);
let x=add(20);
console.log(x);
//by using two values
let sub=(m,o)=>{
    return m-o;
}
console.log(sub(100,10));
let z=sub(100,20);
console.log(z);
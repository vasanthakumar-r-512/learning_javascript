let n=[1,22,33,44,55];
console.log(n[0]);
console.log(n);
let names=["vasanth","ashok","vinith","muhil","ramya"];
console.log(names);
//array destructuring..
let [vin,b,c,d,e]=names;
console.log(vin);
console.log(b);
console.log(c);
//object destructuring
let obj={
    name:"vasanth",
    age:21,
    salary:987654321,
    job:"senior software developer",
    city:"chennai"
}
console.log(obj);
console.log(obj.job);
//destructuring
let{name,age,sal,job,city}=obj;
console.log(name);
console.log(age);
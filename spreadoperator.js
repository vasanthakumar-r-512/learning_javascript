/*
spread operator
the main purpose of spread operator is used to merge or expand the array as wella s object
we can use the spread operator for array as well as object
this spread operator is denoted by"..."
we have to use this spread operator which is followed by an value 
we use spread operator in array which is used to merge or expand an array without creating a new array
*/

// normal method
let arr1=[1,2,3,4];
let arr2=[5,6,7,8];
console.log(arr1,arr2);
let arr3=[1,2,3,4,5,6,7,8];
console.log(arr3);
// spread operator
let arr4=[...arr1,...arr2,9,10];
console.log(arr4);

// for object
// nolmal way
let obj1={
    name:"vasanthakumar",
    age:22
}
let obj2={
    city:"chennai",
    country:"India"
}

// i want to merge to object by using creating new object like
let obj3={
    name:"vasanthakumar",
    age:22,
    city:"chennai",
    country:"India"
}
// in spread operator
let obj4={
    ...obj1,
    ...obj2
}
console.log(obj1,obj2,obj3,obj4);
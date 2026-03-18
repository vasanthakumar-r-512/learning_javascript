let str="  Vasanthakumar  ";
//just print
console.log(str);
//lenght
console.log(str.length);
//concat with str
console.log(str.concat(" R"));
//replace
console.log(str.replace("vasanthakumar","vinith"));
//to upper case
console.log(str.toUpperCase());
//to lower case
console.log(str.toLowerCase());
//slice
console.log(str.slice(1,3));
//indexof
console.log(str.indexOf("n"));
//lastindex
console.log(str.lastIndexOf("a"));
//trimstart
console.log(str.trimStart());//my str is __Vasanthakumar but it is return Vasanthakumar remove the brfor space
//trimend
console.log(str.trimEnd());// it will remove space in the last 
//repeat the string count times in this i will give to 2 so it is print 2 time
console.log(str.repeat(2));
//includes in my string there is no "ask" in my string so it is false 
console.log(str.includes("ask"));
//match
console.log(str.match("asa"));
//charAt
console.log(str.charAt(4));
//charcodeAt
console.log(str.charCodeAt(3));
//padstart add in front and if the lenght is greater than the current + given string  then it will add the string again and again to the length 
console.log(str.padStart(32,"R.vasanthakumar"));
let b=str.padStart(32,"R.vasanthakumar");
console.log(b.length);
//padend add in end
let c="R.vasanthakumar";
console.log(str.padEnd(str.length+c.length,c));

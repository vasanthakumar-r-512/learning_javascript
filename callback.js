function mintu(a,b){
    console.log("i am mintu");
    let z=a();
    let x=b();
    console.log("my weight is : "+(z+x));
}
mintu(
    function av(){
        return 10;
    },
    function bv(){
        return 70
    }
)

//hof higher order function

function cal(c){
    return c+1000;
}
function bonus(a,b){
    let res=a(b);
    console.log(res);
}
bonus(cal,200);
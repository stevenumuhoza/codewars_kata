function sumArray(array) {
if(!Array.isArray(array)||array.length<=1){
    return 0
  }else{
    let solution=array.sort((a,b)=>a-b);
    solution.shift();
    solution.pop();
   return  solution.reduce((acc,curr)=> acc+curr,0)
  }
​
}
console.log( sumArray([ 6, 2, 1, 8, 10 ]));
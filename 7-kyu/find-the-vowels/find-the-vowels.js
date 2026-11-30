function vowelIndices(word){
let vowels=["a","i","u","e","o","y"];
  let solution=word.toLowerCase().split("");
  let answer=[];
  for(let i=0;i<solution.length;i++){
    for(let k=0;k<vowels.length;k++){
    if(solution[i]==vowels[k]){
      answer.push(i+1);
    }
    }
    
  }
  return answer;
}
function solution(nums){
if(!Array.isArray(nums))return[];
return nums.toSorted((a,b)=>a-b)
}
class Solution {
    fourSum(nums, target) {
let temp = [];
    let set = new Set();
    for(let i=0; i<nums.length-3; i++){
        for(let j=i+1; j<nums.length-2; j++){
            for(let k=j+1; k<nums.length-1; k++){
                for(let m=k+1; m<nums.length; m++){
                    if(nums[i]+nums[j]+nums[k]+nums[m] == target){
                        let arr = [nums[i], nums[j], nums[k], nums[m]].sort().join(",");
                        if(!set.has(arr)){
                            temp.push([nums[i], nums[j], nums[k], nums[m]]);
                        }
                        set.add(arr);
                    }
                }
            }
        }
    }
    return temp
    }
}
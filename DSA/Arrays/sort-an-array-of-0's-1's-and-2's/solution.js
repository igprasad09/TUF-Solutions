class Solution {
    sortZeroOneTwo(nums) {
let i=0;
    while(i < nums.length-1){
        let j = i+1;
        while(j > 0){
            if(nums[j-1] > nums[j]){
                [nums[j], nums[j-1]] = [nums[j-1], nums[j]]
            }else{
                break;
            }
            j--;
        }
        i++;
    }
    return nums
       }
}
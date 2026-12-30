class Solution {
    majorityElementTwo(nums) {
       let map = new Map();
    let set = new Set();
    for(let num of nums){
        map.set(num, (map.get(num) || 0) + 1);
        if(map.get(num) > nums.length/3){
            set.add(num)
        }
    }
    return [...set]
    }
}
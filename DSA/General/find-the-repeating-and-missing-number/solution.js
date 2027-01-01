class Solution {
    findMissingRepeatingNumbers(nums) {
let map = new Map();
        for(let num of nums){
            map.set(num, (map.get(num) || 0) + 1);
        }
        let missingNum = -1;
        let dublicateNum = -1;
        let a = 1;
        for(let num of nums){
            if(!map.has(a)){
                missingNum = a;
            }else{
                a++;
            }
            if(map.get(num) > 1) dublicateNum = num
        }
        return [dublicateNum, missingNum]
    }
}
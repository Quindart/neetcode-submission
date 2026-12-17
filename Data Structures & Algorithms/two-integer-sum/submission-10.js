class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        // tao map
        let mapSum = new Map()
        for (let i = 0 ; i < nums.length; i++){
           let de = target - nums[i]
            if(mapSum.has(de)){
                return [mapSum.get(de), i]
            }
            mapSum.set(nums[i], i)
        }
       
    }
}

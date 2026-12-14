class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let mapSum = new Map()
        for (let i = 0 ; i <= nums.length; i++){
            const complement = target - nums[i];
            if (mapSum.has(complement)) {
                return [mapSum.get(complement), i];
            }
            mapSum.set(nums[i], i);
        }
    }
}

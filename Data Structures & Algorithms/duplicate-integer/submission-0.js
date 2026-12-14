class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const setVal = new Set(nums)
        return setVal.size < nums.length
    }
}


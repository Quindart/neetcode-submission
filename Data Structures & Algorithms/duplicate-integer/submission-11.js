class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const setList = new Set(nums)
        return setList.size !== nums.length
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const setArra = new Set(nums)
        return setArra.size != nums.length
    }
}

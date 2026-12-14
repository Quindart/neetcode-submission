class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const mySet = new Set(nums)
        return mySet.size !== nums.length
    }
}

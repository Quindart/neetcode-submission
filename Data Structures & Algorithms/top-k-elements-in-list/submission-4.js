class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // 1. Đếm tần suất bằng Map
        // const count = new Map();
        // for (let i = 0; i < nums.length; i++) {
        //     count.set(nums[i], (count.get(nums[i]) || 0) + 1);
        // }
        const count = new Map()
        for (let i =0 ; i < nums.length ; i++){
            count.set(nums[i], (count.get(nums[i])|| 0) + 1);
        }

        // 2. Tạo n + 1 bucket độc lập (dùng Array.from thay vì new Array)
        // const freq = Array.from({ length: nums.length + 1 }, () => []);
        const freq = Array.from({length: nums.length+ 1},()=>[])
        // 3. Duyệt Map bằng for...of để lấy [key, value]
        // for (const [n, c] of count) {
        //     freq[c].push(n); // n đã là number, không cần Number(n)
        // }
        for (const [n,c] of count){
            freq[c].push(n)
        } 
        // ex: [[1],[2,3],[4]]
        // 4. Duyệt ngược từ tần suất cao nhất về 1
        // const res = [];
        // for (let i = freq.length - 1; i > 0; i--) {
        //     for (const n of freq[i]) {
        //         res.push(n);
        //         if (res.length === k) {
        //             return res;
        //         }
        //     }
        // }
        const ress =[]
        for (let i = freq.length - 1; i >= 0; i--){
            for (const n of freq[i]){
                ress.push(n)
                if(ress.length == k){
                    return ress
                }
            }
        }

        // return res;
    }
}
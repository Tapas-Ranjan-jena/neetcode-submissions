class Solution {
    topKFrequent(nums, k) {
        let map = new Map();

        // Step 1: Count frequency
        for (let num of nums) {
            map.set(num, (map.get(num) || 0) + 1);
        }

        // Step 2: Convert map to array & sort by frequency
        let arr = Array.from(map.entries());
        arr.sort((a, b) => b[1] - a[1]);

        // Step 3: Take first k elements
        let res = [];
        for (let i = 0; i < k; i++) {
            res.push(arr[i][0]);
        }

        return res;
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let numSet = new Set(nums);
        let longest = 0;

        for (let num of numSet) {
            // only start sequence if previous number does NOT exist
            if (!numSet.has(num - 1)) {
                let currentNum = num;
                let count = 1;

                while (numSet.has(currentNum + 1)) {
                    currentNum++;
                    count++;
                }

                longest = Math.max(longest, count);
            }
        }

        return longest;
    }
}

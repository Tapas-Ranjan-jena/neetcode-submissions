class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let map = new Map(); // char -> last index
        let left = 0;
        let res = 0;

        for (let right = 0; right < s.length; right++) {
            if (map.has(s[right]) && map.get(s[right]) >= left) {
                left = map.get(s[right]) + 1;
            }

            map.set(s[right], right);
            res = Math.max(res, right - left + 1);
        }

        return res;
    }
}

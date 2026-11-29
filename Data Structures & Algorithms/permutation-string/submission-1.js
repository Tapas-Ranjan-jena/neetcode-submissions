class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s2.length < s1.length) return false;

        let need = new Array(26).fill(0);
        let window = new Array(26).fill(0);

        for (let ch of s1) {
            need[ch.charCodeAt(0) - 97]++;
        }

        let left = 0;

        for (let right = 0; right < s2.length; right++) {
            let rIdx = s2[right].charCodeAt(0) - 97;
            window[rIdx]++;

            // shrink window when size exceeds s1
            if (right - left + 1 > s1.length) {
                let lIdx = s2[left].charCodeAt(0) - 97;
                window[lIdx]--;
                left++;
            }

            if (arraysEqual(need, window)) {
                return true;
            }
        }

        return false;
    }
}

// helper function
function arraysEqual(a, b) {
    for (let i = 0; i < 26; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

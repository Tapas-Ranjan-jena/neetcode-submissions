class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if( s.length !== t.length) return false

        const map = new Map();
        const n = s.length

        for(let i=0;i<n;i++){
            map.set(s[i],(map.get(s[i]) ?? 0) + 1);
            map.set(t[i],(map.get(t[i]) ?? 0) -1);
        }
        for(const values of map.values()){
            if(values !== 0) return false
        }
        return true;
    }   
}

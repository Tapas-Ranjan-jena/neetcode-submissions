class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let sMap = new Map();
        if(s.length!=t.length) return false;
       
        for(let i=0;i<s.length;i++){
            
           sMap.set(s[i],(sMap.get(s[i]) || 0)+1)
            
        }
        for(let j=0;j<t.length;j++){
            if(!sMap.has(t[j])) return false;
            sMap.set(t[j],sMap.get(t[j])-1)
            if(sMap.get(t[j])<0) return false;
        }
        return true

        
    }
}

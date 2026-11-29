class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let word=""
        for(let i=0;i<s.length;i++){
           
            if (/[a-z0-9]/i.test(s[i])) {
                word += s[i].toLowerCase();
            }
          
        }
        let reverse = word.split("").reverse().join("")
        return(reverse===word)
    }
}

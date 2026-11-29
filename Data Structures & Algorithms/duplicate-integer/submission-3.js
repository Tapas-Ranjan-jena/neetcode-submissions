class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const hash = new Map();
        const n = nums.length;
        for(let i=0;i<n;i++){
            if(hash.has(nums[i])){
                return true;
                }
        
         hash.set(nums[i],i)
        }
       

          return false
}
    }
  

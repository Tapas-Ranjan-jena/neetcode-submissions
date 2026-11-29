class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let n = nums.length;
       let first = new Array(n).fill(1)
       let last = new Array(n).fill(1)
      
      let res= []
       
       let mul=1
       for(let i=0;i<n;i++){
         first[i] = mul;
         mul*=nums[i]
       }
        mul=1
       for(let i=n-1;i>=0;i--){
        
        last[i] = mul;
        mul*=nums[i]

       }
       for(let i=0;i<n;i++){
        res[i]=first[i]*last[i]
       }

       return res;
    }
}

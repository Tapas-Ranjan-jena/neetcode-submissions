class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let res = 0;
        for(let i=0;i<heights.length-1;i++){
            for(let j=i+1;j<heights.length;j++){
                let len=Math.min(heights[i],heights[j])
                let bred=j-i
                res = Math.max(res,len*bred)

            }
        }
        return res;
    }
}

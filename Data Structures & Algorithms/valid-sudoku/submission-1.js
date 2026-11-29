class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let rows = new Map();
        let columns = new Map();
        let boxes = new Map();

        for(let r=0;r<9;r++){
            for(let c=0;c<9;c++){
                let val  = board[r][c]
                if(val===".") continue;

                let box = Math.floor(r/3)*3 + Math.floor(c/3);

                if(!rows.has(r)) rows.set(r,new Set())
                if(!columns.has(c)) columns.set(c,new Set())
                if(!boxes.has(box)) boxes.set(box,new Set())
            
            if(
                rows.get(r).has(val) ||
                columns.get(c).has(val) ||
                boxes.get(box).has(val)
            ){
                return false
            }
            rows.get(r).add(val)
            columns.get(c).add(val)
            boxes.get(box).add(val)
        }
        }
        return true
    }
}

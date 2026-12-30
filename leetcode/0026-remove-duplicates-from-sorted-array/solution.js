/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {

    let i = 0;
    while (i < nums.length-1) {
        if (nums[i] == nums[i+1]){
            for (let j=i+1; j < nums.length-1; j++){
                nums[j]=nums[j+1];
            }
             nums.pop();
        }else{
            i++;
        }
    }
    
};
// Given an sorted array find elements whose sum is zero 
// [-3,-2,-1,0,1,2,3]  -  [-3,3]

const sortedArr = [-3,-2,-1,0,1,2,3]

function sumZero(arr) {
    let left = 0;
    let right = arr.length - 1;

    while(left < right){
        const sum = arr[left] + arr[right];

        if(sum === 0) return [arr[left],arr[right]];
        else if(sum < 0){
            left++
        } else if(sum > 0) {
            right--;
        } 
    }
    return false
}

console.log(sumZero(sortedArr));
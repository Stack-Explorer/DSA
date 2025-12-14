// Given an array and n find greatest sum possible with n numbers from aray

const arr = [200,500,300,100]

function maxSubArraySum(arr, num) {

    let maxSum = 0;
    
    let tempSum = 0;

    for (let i = 0; i < num; i++) {
        maxSum += arr[i]
    }

    tempSum = maxSum;

    for (let i = num; i < arr.length; i++) {
        tempSum = tempSum - arr[i - num] + arr[i];
        console.log(tempSum);
        maxSum = Math.max(tempSum, maxSum);
    }
    return maxSum;
}

console.log(maxSubArraySum(arr,2));
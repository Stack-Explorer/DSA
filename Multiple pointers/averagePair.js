const arr = [2, 4, 6, 8, 10]

function averagePair(sortedArr,desiredValue){

    let left = 0;
    let right = sortedArr.length - 1

    while (left < right) {
        let avg = (arr[left] + arr[right]) / 2;

        if(avg === desiredValue) return [arr[left],arr[right]]

        else if(avg > desiredValue) right--;
        else if(avg < desiredValue) left++

    }
    return false
    
}

console.log(averagePair(arr,7)); 
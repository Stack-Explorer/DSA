function findPivot(arr, start = 0, end = arr.length - 1) {

    let pivot = arr[0];
    let swapIdx = 0;


    for (let i = 1; i < arr.length; i++) {
        if (pivot > arr[i]) {
            swapIdx++
            let temp = arr[swapIdx];
            arr[swapIdx] = arr[i]
            arr[i] = temp
        }
    }

    let temp = arr[0];
    arr[0] = arr[swapIdx];
    arr[swapIdx] = temp;

    console.log(arr);
    return swapIdx
}

console.log(findPivot([4, 8, 2, 1, 5, 7, 6, 3])); 
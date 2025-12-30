function ascendingOrder(a, b) {
    if (a > b) return 1;
    else if (a < b) return -1;
    else return 0
}

function descendingOrder(a, b) {
    if (a > b) return - 1;
    else if (a < b) return 1;
    else return 0
}

function bubbleSort(arr, callback = ascendingOrder) {

    let swap;
    for (let i = 1; i < arr.length; i++) {
        swap = false
        for (let j = 0; j < arr.length - i; j++) {
            if (callback(arr[j], arr[j + 1]) > 0) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp
                swap = true
            }
        } if (!swap) break
    }
    return arr;
}

let arr = [5, 3, 4, 2, 1];
// console.log(bubbleSort(arr));

console.log(bubbleSort(arr, (a, b) => b - a));
function ascendingOrder(a, b) {
    if (a > b) return 1;
    else if (a < b) return -1;
    return 0
}

function insertionSort(arr, comparator) {
    var currentVal;
    for (var i = 1; i < arr.length; i++) {
        currentVal = arr[i];
        for (var j = i - 1; j >= 0 && (comparator(arr[j], currentVal) > 0); j--) {
            arr[j + 1] = arr[j]
        }
        arr[j + 1] = currentVal;
    }
    return arr;
}

console.log(insertionSort([5, 6, 3], (a, b) => b - a)); 
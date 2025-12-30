function ascendingOrder(a, b) {
    if (a > b) return 1;
    if (b > a) return -1
    return 0
}

function selectionSort(arr, comparator) { // Minimum is selected

    let minIdx;
    for (let i = 0; i < arr.length; i++) {
        minIdx = i
        for (let j = i + 1; j < arr.length; j++) {
            if (comparator(arr[j],arr[minIdx]) < 0) minIdx = j
        }
        let temp = arr[i];
        arr[i] = arr[minIdx]
        arr[minIdx] = temp;
    }
    return arr;
}

console.log(selectionSort([5, 3, 4, 2, 1], (a,b)=>a-b)); 
function findRotatedIdx(arr, num) {
    let pivot = findPivot(arr);
    if (pivot > 0 && arr[0] <= num && num <= arr[pivot - 1]) return binarySearch(arr, num, 0, pivot)
    else return binarySearch(arr,num,pivot,arr.length - 1)
}

function binarySearch(arr, num, start = 0, end = arr.length - 1) {
    if (start <= end) {
        let mid = Math.floor((start + end) / 2);
        if (arr[mid] === num) return mid
        else if (arr[mid] < num) return binarySearch(arr, num, mid + 1, end)
        else if (arr[mid] > num) return binarySearch(arr, num, start, end - 1)
    }
    else return -1
}

function findPivot(arr) {
    if (arr.length === 1 || arr[0] < arr[arr.length - 1]) return 0; // [10,20,30]

    let start = 0;
    let end = arr.length - 1;

    while (start <= end) {
        let mid = Math.floor((start + end) / 2);
        if (arr[mid] > arr[mid + 1]) return mid + 1 // [60,70,10,20] -> 2
        else if (arr[start] <= arr[mid]) { // [40,50,60,70,10] -> 4
            start = mid + 1
        } else /*if(arr[start] > arr[mid]) */ { // [60,70,10,20,30,40] -> 2
            end = mid - 1
        }
    }

}

console.log(findRotatedIdx([10, 20, 30, 40, 50, 60], 40));
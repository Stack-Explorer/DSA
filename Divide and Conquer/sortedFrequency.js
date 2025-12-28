function sortedFrequency(arr, num) {
    let firstIdx = findFirst(arr, num);
    if (firstIdx === -1) return 0;
    let lastIdx = findLast(arr, num)
    return (lastIdx - firstIdx) + 1
}

function findFirst(arr, num, low = 0, high = arr.length - 1) {
    if (high >= low) {
        let mid = low + Math.floor((high - low) / 2);
        if ((mid === 0 || arr[mid - 1]) !== num && arr[mid] === num) {
            return mid;
        } else if (arr[mid] !== num) {
            return findFirst(arr, num, mid + 1, high)
        } else {
            return findFirst(arr, num, low, high - 1)
        }
    }
    return - 1;
}

function findLast(arr, num, low = 0, high = arr.length - 1) {
    if (high >= low) {
        let mid = low + Math.floor((high - low) / 2);
        if ((mid === arr.length - 1 || num < arr[mid + 1]) && arr[mid] === num) { // ARR = [1,2,3]
            return mid
        } else if (num < arr[mid]) { // Arr = [1,2,2,3,3,3,3]
            return findLast(arr, num, low, mid - 1)
        } else { // Arr = [1,2,2,2,2,2,3]
            return findLast(arr, num, mid + 1, high)
        }
    }
    return - 1 // In case num not found
}

const arr = [1, 2, 2, 2, 3]

console.log(sortedFrequency(arr, 45));
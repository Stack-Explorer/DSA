// Given in and array find the index of element - Time Complexity of O(log n)

const arr = [1, 2, 3, 4]

function search(arr, num) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let middle = Math.floor((left + right) / 2);

        const currElem = arr[middle];

        if (num > currElem) left = middle + 1;
        else if (num < currElem) right = middle - 1;
        else return middle;
    }
    return -1;
}

console.log(search(arr,2));
// Given in an array just count unique values in an array 
// countUniqueValues([1,2,2,3]) - 3

const arr = [1, 2, 2, 3]

function countUniqueValues(arr) {

    let i = 0;

    for (let j = 1; j < arr.length; j++) {
        if (arr[i] !== arr[j]) {
            i++;
            arr[i] = arr[j];
            console.log(arr);
        }
    }
    return i + 1;
}

countUniqueValues(arr)
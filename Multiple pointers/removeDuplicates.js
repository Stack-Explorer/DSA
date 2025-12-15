const arr = [1, 2, 2, 2, 2, 4];

function removeDuplicates(arr) {
    if (arr.length === 0) return arr;

    let i = 0; // slow pointer (last unique index)

    for (let j = 1; j < arr.length; j++) {
        if (arr[i] !== arr[j]) {
            i++;
            arr[i] = arr[j]; // place the new unique value
        }
    }

    // optional: trim the array to contain only unique values
    console.log(arr);
    arr.length = i + 1;

    return arr;
}

console.log(removeDuplicates(arr)); // [1, 2, 4]

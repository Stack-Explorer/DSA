// Given an array find duplicates in array and return elements in array
// [1,2,3,4,5,1] - [1]
// [1,2,3,4,5] - []      (No duplicates found)

const arr = [1, 2, 3, 4, 1, 1]

function findAllDuplicates(arr) {

    if (arr.length === 0) return [];

    const arrayValueObj = {};
    var dupliacteNumsArray = []

    for (const element of arr) {
        arrayValueObj[element] = (arrayValueObj[element] || 0) + 1;
    }

    for (const key in arrayValueObj) {
        if (arrayValueObj[key] > 1) {
            const convertedKey = Number(key)
            dupliacteNumsArray.push(convertedKey);
        }

    }
    if (dupliacteNumsArray.length === 0) return []
    return dupliacteNumsArray;
}

console.log(findAllDuplicates(arr)); 
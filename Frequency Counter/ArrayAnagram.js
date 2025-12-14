// Write a function same(arr1, arr2) that takes in two arrays.
// The function should return true if every value in arr1 has its corresponding value squared in arr2, and the frequency of values must match.
// Otherwise, return false.

const arr1 = [1, 2, 3, 2, 5];
const arr2 = [1, 4, 9, 4, 25];

function same(arr1, arr2) {
    if (arr1.length !== arr2.length) return undefined;

    let anagram1 = {};
    let anagram2 = {};

    for (const val of arr1) {
        anagram1[val] = (anagram1[val] || 0) + 1;
    }

    for (const val of arr2) {
        anagram2[val] = (anagram2[val] || 0) + 1;
    }

    for (const key in anagram1) {
        console.log(key,": ",anagram1[key]);
        if(!(key ** 2) in anagram2) return false;
    }
    
}

same(arr1, arr2)
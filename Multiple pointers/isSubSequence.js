// Write a function called isSubsequence which takes in two strings and checks whether the characters in the first string form a subsequence of the characters in the second string. In other words, the function should check whether the characters in the first string appear somewhere in the second string, without their order changing.

/*
isSubsequence('hello', 'hello world'); // true
isSubsequence('sing', 'sting'); // true
isSubsequence('abc', 'abracadabra'); // true
isSubsequence('abc', 'acb');
 */

const str1 = "stings";
const str2 = "stringtls";

function isSubSequence(string, string2) {

    let i = 0;

    for (let j = 0; j < string2.length; j++) {
        if (string[i] === string2[j]) i++
    }
    return i === string.length ? true : false
}
console.log(isSubSequence(str1, str2));
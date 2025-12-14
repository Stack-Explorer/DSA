// Given two string string1 and string2 write function that string1 as message can be built from string2 
// constructNote('abc','dcba') - true
// constructNote('aa','abcd') - false
// note - frequency matters

const string1 = "abc";
const string2 = "dcba";

function constructNote(string1, string2) {
    const freqCounter1 = {};
    const freqCounter2 = {};

    for (const char of string1) {
        freqCounter1[char] = (freqCounter1[char] || 0) + 1;
    }

    for (const char of string2) {
        freqCounter2[char] = (freqCounter2[char] || 0) + 1;
    }

    for (const key in freqCounter1) {
        if(!key in freqCounter2) return false;
        if(freqCounter1[key] !== freqCounter2[key]) return false;
    }
    return true;
}

console.log(constructNote(string1,string2)); 
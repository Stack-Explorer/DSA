const string1 = "abc";
const string2 = "abcd";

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
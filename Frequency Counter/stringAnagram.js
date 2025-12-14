// given two strings find if str2 is anagaram of str 1

const str1 = "vinit";
const str2 = "tiniv"

function checkAnagrams(str1, str2) {
    if (str1.length !== str2.length) return false;

    const Obj1 = {};
    const Obj2 = {};

    for (const char of str1) {
        Obj1[char] = (Obj1[char] || 0) + 1
    }

    for (const char of str2) {
        Obj2[char] = (Obj2[char] || 0) + 1
    }

    for (const key in Obj1) {
        if (!key in Obj2) return false;
        if(Obj2[key] !== Obj1[key]) return false
    }

    return true;

}

console.log(checkAnagrams(str1,str2)); 
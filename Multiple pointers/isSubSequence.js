const str1 = "stings";
const str2 = "stringtls";

function isSubSequence(string, string2) {

    let i = 0;

    for (let j = 0; j < string2.length; j++) {
        if (string[i] === string2[j]) i++
    }
   return i === string.length ? true : false
}
console.log(isSubSequence(str1,str2));
function merge(arr1, arr2) {
    let i = 0;
    let j = 0;

    let arr = [];

    while (i < arr1.length && j < arr2.length) {
        console.log({ i });
        if (arr1[i] < arr2[j]) {
            arr.push(arr1[i]);
            i++;
        } else if (arr2[j] < arr1[i]) {
            arr.push(arr2[j])
            j++;
        }
    }

    while (i < arr1.length) {
        arr.push(arr1[j])
        i++
    }

    while (j < arr2.length) {
        arr.push(arr2[j])
        j++
    }
    
    return arr;
}

merge([1, 10, 50, 79, 89], [2, 14, 99])
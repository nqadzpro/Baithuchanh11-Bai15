function kiemTra(arr, kyTu) {
    if (!Array.isArray(arr)) {
        return "Dữ liệu không hợp lệ"
    }
    if (typeof kyTu !== "string" ||
        kyTu.length !== 1
    ) {
        return "Dữ liệu không hợp lệ"
    }
    let dem = 0;
    for (let i=0; i<arr.length; i++) {
        if (arr[i] === kyTu) {
            dem ++;
        }
    }
    if (dem === 0) {
        return -1;
    } else {
        return dem;
    } 
}
console.log(kiemTra(["a", "b", "a", "c"], "a")); // 2
console.log(kiemTra(["a", "b", "c"], "x"));      // -1
console.log(kiemTra([], "a"));                   // -1
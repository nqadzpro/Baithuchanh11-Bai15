function daoNguocMang (arr) {
    if (!Array.isArray(arr)) {
        return "Dữ liệu không hợp lệ";
    } else {
        let ketQua = [];
        for (let i=arr.length-1; i>=0; i--) {
            ketQua.push(arr[i])
        }
        return ketQua;
    }
}
console.log(daoNguocMang([1, 2, 3, 4]));
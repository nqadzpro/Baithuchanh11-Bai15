function doiCho(a, b) {
    if (!Number.isInteger(a) ||
        !Number.isInteger(b)) {
        return "Dữ liệu không hợp lệ";
    } else {
        let ketQua = [b, a];
        return ketQua;
    }
}
console.log(doiCho(10, 5));
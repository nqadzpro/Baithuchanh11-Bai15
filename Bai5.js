function soNguyenNN (a, b, c) {
    if (!Number.isInteger(a) ||
        !Number.isInteger(b) ||
        !Number.isInteger(c)
    ) {
        return "Dữ liệu đầu vào không hợp lệ";
    }
    let min = a;
    if (b<min) {
        min = b;
    }
    if (c<min) {
        min = c;
    }
    return min;
}

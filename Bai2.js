function dienTich(banKinh) {
    if (!Number.isFinite(banKinh) || banKinh < 0) {
        return "Bán kính không hợp lệ";
    }
    return banKinh*3.14*banKinh;
}
function chuVi(banKinh) {
    if (!Number.isFinite(banKinh) || banKinh < 0) {
        return "Bán kính không hợp lệ";
    }
    return banKinh*2*3.14;
}
console.log(dienTich(2).toFixed(2));
console.log(chuVi(1).toFixed(2));
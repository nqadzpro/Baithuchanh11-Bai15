function soNguyenDuong (number) {
    if (!Number.isInteger(number)) {
        return "Dữ liệu không hợp lệ";
    }
    else {
        if(number<=0) {
            return false;
        }
        else {
            return true;
        }
    }
} 
console.log(soNguyenDuong(3));
const numbers = [1, 2, 3, 4, 5,6,7,8,9,10];
for(let i = 0; i < numbers.length; i++){
    console.log(numbers[i]);
}
//ForEach
//ForEach khác for ở chỗ: không cần biết trước số lần lặp
// không thể sử dụng được các từ khóa:continue, break, return
numbers.forEach((value, index, array) => {
    console.log(value,index,array);
});

// Bài toán: Lọc ra các phần tử chẵn và trả về một mảng mới có các phần tử chẵn đó
let newNumbers = [];
for(let i = 0; i < numbers.length; i++){
    if(numbers[i] % 2 === 0){
        newNumbers.push(numbers[i]);
    }
}
console.log(newNumbers);
// filter(): sử dụng để duyệt qua các phần tử của mảng
// trả về một mảng mới có các phần tử thỏa mãn điều kiện
const resultFilter = numbers.filter((Element)=>{
    return Element % 2 === 0 ;
});
console.log("resultFilter:",resultFilter);

// Bài toán tìm kiếm trong mảng xem có phần tử nào = 5 hay ko? nếu có sẽ trả
// về phần tử đầu tiên tìm thấy, nếu không sẽ trả về null
for(let i = 0;i<numbers.length;i++){
    if(numbers[i] === 5){
        console.log(numbers[i]);
        break;
    } else {
        console.log(null);
    }
}

// find(): duyệt qua các phần tử của mảng, trả về phần tử đầu tiên được tìm thấy
// nếu ko sẽ trả về undefined
const resultFind = numbers.find((Element)=>{
    return Element === 5;
});
console.log("resultFind:",resultFind);

// Bài toán: Tiến hành tạo một mảng mới từ mảng numbers, có các giá trị được
// format sau : ["Vị trí 1:", "Vị trí 2:",...]
let formatNumbers = [];
for(let i = 0; i < numbers.length; i++){
    formatNumbers.push(`Vị trí ${numbers[i]}:`);
}
console.log("Mảng formatNumbers:",formatNumbers);


// map(): sử dụng để duyệt qua các phần tử của mảng
//trả về 1 mảng mới có sô lượng phần tử bằng với số lượng phần tử của mảng cũ
// nhưng đã được tinh chỉnh, định dạng
const resultMap =numbers.map((element)=>{
    return `Vị trí ${element}:`;
})
console.log("Mảng result map:",resultMap);

const scores =[8,6,9,10,5];
// Bài toán: Kiểm tra xem lớp CNTT7 có học tốt hay ko ? Điều kiện:
// Tất cả điểm số phải lớn hơn hoặc bằng 5
// Nếu thỏa mãn thì trả về true, ngược lại trả về false
const checkResult =()=>{
    let flag = true;
    for(let i = 0; i < scores.length; i++){
        if (scores[i]<5) {
            flag = false;
        }
    }
    return flag;
}
console.log(checkResult());


// every(): duyệt qua các phần tử của mảng, trả về true nếu tất cả điều kiện
// đều thỏa mãn, trả về false khi 1 điều kiện bị sai
const resultEvery = scores.every((score)=>{
    return score >= 5;
});
console.log("resultEvery:",resultEvery);

// Bài toán: tỉnh tổng các phần tử trong mảng numbers
let total = 0;
for(let i = 0; i < numbers.length; i++){
    total += numbers[i];
}
console.log("total", total);


// reduce(): duyệt qua các phẩn tử của mảng và sẽ trả về một giá trị duy nhất
const resultTotal = numbers.reduce((previousValue,currentValue)=>{
    return previousValue +currentValue;
},0);
console.log("resultTotal=",resultTotal);


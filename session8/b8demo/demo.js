const sum = (firstNumber, secondNumber) => {
    return firstNumber + secondNumber;
};
const result =sum(10, 20);
console.log("sum =",result);

// HOF 
//  Hàm nhận hàm khác làm tham số
function greet(name){
    return `Hello, ${name}!`;
}
console.log(greet("Alice"));

function processUserInput(callback) {
    // callback <=> greet
    const name = "Alice";
    console.log(callback(name));
    // Dòng 19 tương đương với đoạn code sau: greet(name)
}
processUserInput(greet);

// 2. Hàm trả về hàm khác
function mutiplyBy(x){
    return function(y){
        return x*y;
    };
}
const double = mutiplyBy(2);
// double <=> function(y){
//return x*y;
// }
console.log("double",double(5));

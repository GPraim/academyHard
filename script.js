let num = 266219;

let product = 1;

for (let i = 0; i < num.toString().length; i++) {
    product *= parseInt(num.toString()[i]);
}
console.log(product);
product = product ** 3;
let result = product.toString().slice(0, 2);
console.log(result);
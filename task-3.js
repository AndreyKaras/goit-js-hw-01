 function getElementWidth(content, padding, border ) {

    let contentNumber = Number.parseFloat(content);
    let paddingNumber = Number.parseFloat(padding) * 2;
    let borderNumber = Number.parseFloat(border) * 2;


 const totalPrice = `${parseFloat(contentNumber)+ (paddingNumber) + (borderNumber)}px`;
 return totalPrice;
 }

console.log(getElementWidth("50px", "8px", "4px")); // 74
console.log(getElementWidth("60px", "12px", "8.5px")); // 101
console.log(getElementWidth("200px", "0px", "0px")); // 200

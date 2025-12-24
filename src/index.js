"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("#19. TypeScript homework example file");
function sumArray(numbers) {
    return numbers.reduce((sum, n) => sum + n, 0);
}
console.log(sumArray([1, 2, 3, 4])); // 10
console.log(sumArray([])); // 0
function createUser(name, age, isActive = true) {
    return { name, age, isActive };
}
const newUser = createUser("Анна", 25);
console.log(newUser);
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["Pending"] = "Pending";
    OrderStatus["Shipped"] = "Shipped";
    OrderStatus["Delivered"] = "Delivered";
    OrderStatus["Cancelled"] = "Cancelled";
})(OrderStatus || (OrderStatus = {}));
function getOrderStatus(status) {
    switch (status) {
        case OrderStatus.Pending:
            return "Замовлення очікує на обробку";
        case OrderStatus.Shipped:
            return "Замовлення було відправлено";
        case OrderStatus.Delivered:
            return "Замовлення доставлено";
        case OrderStatus.Cancelled:
            return "Замовлення скасовано";
        default:
            throw new Error("Невідомий статус замовлення");
    }
}
console.log(getOrderStatus(OrderStatus.Pending));
console.log(getOrderStatus(OrderStatus.Shipped));
console.log(getOrderStatus(OrderStatus.Delivered));
console.log(getOrderStatus(OrderStatus.Cancelled));
//# sourceMappingURL=index.js.map
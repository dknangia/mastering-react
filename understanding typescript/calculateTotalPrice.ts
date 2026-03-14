function calculateTotalPriceTS(product: {
    name: string; unitPrice: number
}, quantity: number, discount: number) {
    const priceWithoutDiscount = product.price * quantity;
    const discountAmount = priceWithoutDiscount * discount;
    return priceWithoutDiscount - discountAmount;
}

let score = 9;
console.log("score", score, typeof score)
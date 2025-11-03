function fruit(fruit, weight, price) {
    const kg = 0.001 * weight;
    const totalPrice = kg * price;
    console.log(`I need $${totalPrice.toFixed(2)} to buy ${kg.toFixed(2)} kilograms ${fruit}.`);
}
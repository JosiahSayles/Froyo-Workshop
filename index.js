const customerFroyoFlavorsInput = prompt(
  "Please enter the list of Froyo flavors seperated by comas."
);

function stringToArray(flavors) {
  const order = flavors.split(",");
  return order;
}

const flavorsArray = stringToArray(customerFroyoFlavorsInput);

function orderTotal(order) {
  const flavorOrderTotal = order.length;
  return flavorOrderTotal;
}

function countFlavors(order) {
  const flavorAmounts = {};
  for (let i = 0; i < order.length; i++) {
    const flavor = order[i];
    if (flavorAmounts[flavor]) {
      flavorAmounts[flavor]++;
    } else {
      flavorAmounts[flavor] = 1;
    }
  }
  return flavorAmounts;
}

function displayFlavorOrders(flavors) {
  console.log(flavors);
  console.log(`You have ordered ${orderTotal(flavors)} flavors`);
  const flavorAmounts = countFlavors(flavors);
  console.log(`The flavors you ordered are`);
  for (let flavor in flavorAmounts) {
    console.log(`${flavor} ${flavorAmounts[flavor]}`);
  }
}

displayFlavorOrders(flavorsArray);

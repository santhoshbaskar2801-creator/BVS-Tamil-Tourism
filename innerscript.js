let totalItems = 0;
let totalPrice = 0;

function addItem(button) {
    let productBox = button.closest(".item-box");
    let price = parseInt(productBox.querySelector(".item-cost").dataset.rate);

    totalItems++;
    totalPrice += price;

    document.getElementById("itemCounter").innerText = totalItems;
    document.getElementById("priceCounter").innerText = totalPrice;
}

function removeItem(button) {
    let productBox = button.closest(".item-box");
    let price = parseInt(productBox.querySelector(".item-cost").dataset.rate);

    if (totalItems > 0) {
        totalItems--;
        totalPrice -= price;

        document.getElementById("itemCounter").innerText = totalItems;
        document.getElementById("priceCounter").innerText = totalPrice;
    }
}

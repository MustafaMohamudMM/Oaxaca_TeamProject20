const menuItems = {
    //Mains
    "Beef Taco": ["5.99","mains"],
    "Chicken Taco": ["5.99","mains"],
    "Veggie Beef Taco": ["6.49","mains"],
    "Black Bean Taco": ["5.49","mains"],
    "Plain Nachos": ["4.99","mains"],
    "Cheesy Nachos": ["5.49","mains"],
    "Chilli Nachos": ["5.99","mains"],
    "Cheesy Chilli Nachos": ["6.49","mains"],
    "Beef Burritos": ["7.99","mains"],
    "Chicken Burritos": ["7.99","mains"],
    "Veggie Beef Burritos": ["8.49","mains"],
    "Breadsticks and Salsa": ["3.99","mains"],
    "Avocado Salsa": ["4.49","mains"],
    "Sopes": ["4.99","mains"],
    "Bean Empanadas": ["5.49","mains"],
    "Chicken Flautas": ["5.99","mains"],
    "Mixed Bean Chimichangas": ["6.99","mains"],
    "Veggie Beef Chilli": ["7.49","mains"],
    "Black Bean Chilli": ["6.99","mains"],
    "Bean Chili Nachos": ["6.49","mains"],
    "Vegan Chicken Tacos": ["6.49","mains"],
    "Vegan Cheesy Nachos": ["5.99","mains"],

    //Appertizers
    "Chicken Soup": ["4.99","appertizers"],
    "Mushroom Soup": ["4.49","appertizers"],
    "Tomato Soup": ["4.49","appertizers"],
    "Potato and Leek Soup": ["4.99","appertizers"],
    "Chicken Caeser Salad": ["6.99","appertizers"],
    "Avocado Salad": ["5.99","appertizers"],
    "Mixed Salad": ["5.49","appertizers"],
    "Breadsticks": ["2.99","appertizers"],
    "Black Beans": ["3.49","appertizers"],
    "Red Lentils": ["3.49","appertizers"],
    "Mozerella sticks": ["4.49","appertizers"],

    //Desserts
    "Dulce de Leche": ["2.99","desserts"],
    "Trio of Ice Cream": ["2.99","desserts"],
    "Mangonada Sorbet": ["2.99","desserts"],
    "Vanilla Cheesecake": ["2.99","desserts"],
    "Chocoflan": ["2.99","desserts"],
    "Churros": ["2.99","desserts"],
    "Champurrado": ["2.99","desserts"],

    //Drinks
    "White wine": ["2.99","drinks"],
    "Red wine": ["2.99","drinks"],
    "Lager": ["2.99","drinks"],
    "Mohito": ["2.99","drinks"],
    "Coca cola": ["2.99","drinks"],
    "Diet coke": ["2.99","drinks"],
    "Lemonade": ["2.99","drinks"],
    "Still water": ["2.99","drinks"],
};

document.addEventListener("DOMContentLoaded", function() {
    updateSendToKitchenButtonVisibility();
});

// Function to add or update the selected item
function addToSelectedItems(item, price) {
    var selectedItemsList = document.getElementById("selectedItemsList");
    var exists = false;
    var existingItemLi = null;

    // Check if the item already exists in the list
    selectedItemsList.querySelectorAll("li").forEach(function (li) {
        var parts = li.textContent.split(' x');
        var itemName = parts[0];
        var qty = parts.length > 1 ? parseInt(parts[1]) : 1;
        updateSendToKitchenButtonVisibility();

        // If the item exists, increment the quantity and update the text content
        if (itemName === item) {
            qty++;
            li.textContent = itemName + ' x' + qty;
            exists = true;
            existingItemLi = li;
            return;
        }
    });

    // If the item does not exist, add it to the list
    if (!exists) {
        var li = document.createElement("li");
        li.textContent = item + ' x1';
        selectedItemsList.appendChild(li);
        existingItemLi = li;
    }

    // Remove existing minus button if present
    var existingMinusButton = existingItemLi.querySelector(".minus-button");
    if (existingMinusButton) {
        existingMinusButton.remove();
    }

    // Create and append new minus button
    var minusButton = createMinusButton(existingItemLi, item, price, updateTotalPrice);
    minusButton.classList.add("minus-button");
    existingItemLi.appendChild(minusButton);

    updateTotalPrice(); // Update total price
}

// Function to create the minus button
function createMinusButton(li, itemName, price, updateTotalCallback) {
    var minusButton = document.createElement("input");
    minusButton.type = "button";
    minusButton.value = "-";
    minusButton.addEventListener("click", function () {
        var parts = li.textContent.split(' x');
        var qty = parseInt(parts[1]);
        if (qty > 1) {
            qty--;
            li.textContent = itemName + ' x' + qty;
            updateTotalCallback(-price); // Subtract the price of the item
        } else {
            li.remove(); // Remove the item from the list
            updateTotalCallback(-price); // Subtract the price of the item
            updateSendToKitchenButtonVisibility(); // Update send to kitchen button visibility
        }
        // Create a new minus button
        var newMinusButton = createMinusButton(li, itemName, price, updateTotalCallback);
        li.appendChild(newMinusButton); // Append the new minus button
        // Update the total price after modifying the quantity
        updateTotalPrice();
    });
    return minusButton;
}

// Function to update total price
function updateTotalPrice() {
    console.log("Updating total price...");
    var totalPriceInput = document.querySelector("#totalPrice input");
    var total = 0;

    // Calculate total price
    var selectedItemsList = document.getElementById("selectedItemsList");
    selectedItemsList.querySelectorAll("li").forEach(function (li) {
        var parts = li.textContent.split(' x');
        var itemName = parts[0];
        var qty = parseInt(parts[1]);
        total += parseFloat(menuItems[itemName][0]) * qty;
    });

    console.log("Total price updated to: £" + total.toFixed(2));

    // Update total price display
    totalPriceInput.value = '£' + total.toFixed(2);
}

// Function to show the mains dropdown
function showMainsDropdown(event, button, categoryName) {
    event.stopPropagation();

    var dropdown = document.getElementById("mainsDropdown");
    var subDropdown = document.getElementById("subDropdown");
    var totalDiv = document.getElementById("totalPrice");

    if (button.classList.contains('selected')) {
        subDropdown.style.display = "none";
        totalDiv.style.display = "none";
        dropdown.style.display = "none";
        button.classList.remove("selected", "main-selected");
        return;
    }

    var mainItems = document.querySelectorAll('.left-buttons button');
    mainItems.forEach(item => {
        if (item !== button && item.classList.contains('selected')) {
            item.classList.remove('selected', 'main-selected');
            hideSubDropdown(item);
        }
    });

    dropdown.style.display = "flex";
    button.classList.add("selected");
    showSubDropdown(button, categoryName);

    totalDiv.style.display = "block";
}

// Function to hide the sub-dropdown
function hideSubDropdown(button) {
    var subDropdown = document.getElementById("subDropdown");
    subDropdown.style.display = "none";

    var totalDiv = document.getElementById("totalPrice");
    totalDiv.style.display = "none";

    var dropdown = document.getElementById("mainsDropdown");
    dropdown.style.display = "none";

    button.classList.remove("selected", "main-selected");
}

// Function to show the sub-dropdown for mains
function showSubDropdown(mainDropdownItem, mainCategory) {
    var subDropdown = document.getElementById("subDropdown");
    var totalDiv = document.getElementById("totalPrice");

    startersDropdown.style.display = "none";
    drinksDropdown.style.display = "none";

    if (mainDropdownItem.classList.contains("main-selected")) {
        subDropdown.style.display = "none";
        mainDropdownItem.classList.remove("main-selected");
        totalDiv.style.display = "none";
        return;
    }

    subDropdown.style.display = "flex";
    subDropdown.innerHTML = "";

    var items;
    switch (mainCategory) {
        case "Tacos":
            items = ["Beef Taco", "Chicken Taco", "Veggie Beef Taco", "Black Bean Taco"];
            mainDropdownItem.classList.add("main-selected");
            break;
        case "Nachos":
            items = ["Plain Nachos", "Cheesy Nachos", "Chilli Nachos", "Cheesy Chilli Nachos"];
            mainDropdownItem.classList.add("main-selected");
            break;
        case "Burritos":
            items = ["Beef Burritos", "Chicken Burritos", "Veggie Beef Burritos"];
            mainDropdownItem.classList.add("main-selected");
            break;
        case "Light bites":
            items = ["Breadsticks and Salsa", "Avocado Salsa", "Sopes", "Bean Empanadas", "Chicken Flautas"];
            mainDropdownItem.classList.add("main-selected");
            break;
        case "Vegetarian":
            items = ["Mixed Bean Chimichangas", "Veggie Beef Chilli", "Black Bean Chilli", "Bean Chili Nachos"];
            mainDropdownItem.classList.add("main-selected");
            break;
        case "Vegan":
            items = ["Vegan 'chicken' Tacos", "Vegan Cheesy Nachos"];
            mainDropdownItem.classList.add("main-selected");
            break;
        default:
            items = [];
    }

    items.forEach(item => {
        var subBox = document.createElement("div");
        subBox.className = "box";
        subBox.innerHTML = item;
        subBox.onclick = function () {
            subBox.classList.toggle("selected");

            if (subBox.classList.contains("selected")) {
                addToSelectedItems(item, getPriceForItem(item)); // Add item to basket
            } else {
                removeFromSelectedItems(item); // Remove item from basket
            }

            var subBoxes = subDropdown.querySelectorAll('.box.selected');
            if (subBoxes.length === 0) {
                mainDropdownItem.classList.remove('main-selected');
                subDropdown.style.display = "none";
            } else {
                mainDropdownItem.classList.add('main-selected');
            }
        };
        subDropdown.appendChild(subBox);
    });

    totalDiv.style.display = "block";
}

// Function to show the starters dropdown
function showStartersDropdown(event, button, categoryName) {
    event.stopPropagation();

    var dropdown = document.getElementById("startersDropdown");
    var subDropdown = document.getElementById("startersSubDropdown");
    var totalDiv = document.getElementById("totalPrice");

    mainsDropdown.style.display = "none";
    drinksDropdown.style.display = "none";

    if (button.classList.contains('selected')) {
        subDropdown.style.display = "none";
        totalDiv.style.display = "none";
        dropdown.style.display = "none";
        button.classList.remove("selected", "main-selected");
        return;
    }

    var mainItems = document.querySelectorAll('.left-buttons button');
    mainItems.forEach(item => {
        if (item !== button && item.classList.contains('selected')) {
            item.classList.remove('selected', 'main-selected');
            hideSubDropdownStarters(item);
        }
    });

    dropdown.style.display = "flex";
    button.classList.add("selected");
    showSubDropdownStarters(button, categoryName);

    totalDiv.style.display = "block";
}

// Function to hide the starters sub-dropdown
function hideSubDropdownStarters(button) {
    var subDropdown = document.getElementById("startersSubDropdown");
    subDropdown.style.display = "none";

    var totalDiv = document.getElementById("totalPrice");
    totalDiv.style.display = "none";

    var dropdown = document.getElementById("startersDropdown");
    dropdown.style.display = "none";

    button.classList.remove("selected", "main-selected");
}

// Function to show the starters sub-dropdown
function showSubDropdownStarters(mainDropdownItem, mainCategory) {
    var subDropdown = document.getElementById("startersSubDropdown");
    var totalDiv = document.getElementById("totalPrice");

    if (mainDropdownItem.classList.contains("main-selected")) {
        subDropdown.style.display = "none";
        mainDropdownItem.classList.remove("main-selected");
        totalDiv.style.display = "none";
        return;
    }

    subDropdown.style.display = "flex";
    subDropdown.innerHTML = "";

    var items;
    switch (mainCategory) {
        case "Soup":
            items = ["Chicken Soup", "Mushroom Soup", "Tomato Soup", "Potato and Leek Soup"];
            mainDropdownItem.classList.add("main-selected");
            break;
        case "Salad":
            items = ["Chicken Caeser Salad", "Avocado Salad", "Mixed Salad"];
            mainDropdownItem.classList.add("main-selected");
            break;
        case "Appetiser":
            items = ["Breadsticks", "Black Beans", "Red Lentils", "Mozerella sticks"];
            mainDropdownItem.classList.add("main-selected");
            break;
        default:
            items = [];
    }

    items.forEach(item => {
        var subBox = document.createElement("div");
        subBox.className = "box";
        subBox.innerHTML = item;
        subBox.onclick = function () {
            subBox.classList.toggle("selected");

            if (subBox.classList.contains("selected")) {
                addToSelectedItems(item, getPriceForItem(item)); // Add item to basket
            } else {
                removeFromSelectedItems(item); // Remove item from basket
            }

            var subBoxes = subDropdown.querySelectorAll('.box.selected');
            if (subBoxes.length === 0) {
                mainDropdownItem.classList.remove('main-selected');
                subDropdown.style.display = "none";
            } else {
                mainDropdownItem.classList.add('main-selected');
            }
        };
        subDropdown.appendChild(subBox);
    });

    totalDiv.style.display = "block";
}

// Function to show the drinks dropdown
function showDrinksDropdown(event, button, categoryName) {
    event.stopPropagation();

    var dropdown = document.getElementById("drinksDropdown");
    var subDropdown = document.getElementById("drinksSubDropdown");
    var totalDiv = document.getElementById("totalPrice");

    mainsDropdown.style.display = "none";
    startersDropdown.style.display = "none";

    if (button.classList.contains('selected')) {
        subDropdown.style.display = "none";
        totalDiv.style.display = "none";
        dropdown.style.display = "none";
        button.classList.remove("selected", "main-selected");
        return;
    }

    var mainItems = document.querySelectorAll('.left-buttons button');
    mainItems.forEach(item => {
        if (item !== button && item.classList.contains('selected')) {
            item.classList.remove('selected', 'main-selected');
            hideSubDropdownDrinks(item);
        }
    });

    dropdown.style.display = "flex";
    button.classList.add("selected");
    showSubDropdownDrinks(button, categoryName);

    totalDiv.style.display = "block";
}

// Function to hide the drinks sub-dropdown
function hideSubDropdownDrinks(button) {
    var subDropdown = document.getElementById("drinksSubDropdown");
    subDropdown.style.display = "none";

    var totalDiv = document.getElementById("totalPrice");
    totalDiv.style.display = "none";

    var dropdown = document.getElementById("drinksDropdown");
    dropdown.style.display = "none";

    button.classList.remove("selected", "main-selected");
}

// Function to show the drinks sub-dropdown
function showSubDropdownDrinks(mainDropdownItem, mainCategory) {
    var subDropdown = document.getElementById("drinksSubDropdown");
    var totalDiv = document.getElementById("totalPrice");

    if (mainDropdownItem.classList.contains("main-selected")) {
        subDropdown.style.display = "none";
        mainDropdownItem.classList.remove("main-selected");
        totalDiv.style.display = "none";
        return;
    }

    subDropdown.style.display = "flex";
    subDropdown.innerHTML = "";

    var items;
    switch (mainCategory) {
        case "Alcoholic":
            items = ["White wine", "Red wine", "Lager", "Mohito"];
            mainDropdownItem.classList.add("main-selected");
            break;
        case "Soft":
            items = ["Coca cola", "Diet coke", "Lemonade","Still water"];
            mainDropdownItem.classList.add("main-selected");
            break;
        default:
            items = [];
    }

    items.forEach(item => {
        var subBox = document.createElement("div");
        subBox.className = "box";
        subBox.innerHTML = item;
        subBox.onclick = function () {
            subBox.classList.toggle("selected");

            if (subBox.classList.contains("selected")) {
                addToSelectedItems(item, getPriceForItem(item)); // Add item to basket
            } else {
                removeFromSelectedItems(item); // Remove item from basket
            }

            var subBoxes = subDropdown.querySelectorAll('.box.selected');
            if (subBoxes.length === 0) {
                mainDropdownItem.classList.remove('main-selected');
                subDropdown.style.display = "none";
            } else {
                mainDropdownItem.classList.add('main-selected');
            }
        };
        subDropdown.appendChild(subBox);
    });

    totalDiv.style.display = "block";
}

// Function to show the desserts dropdown
function showDessertsDropdown(event, button, categoryName) {
    event.stopPropagation();

    var dropdown = document.getElementById("dessertsDropdown");
    var subDropdown = document.getElementById("dessertsSubDropdown");
    var totalDiv = document.getElementById("totalPrice");

    if (button.classList.contains('selected')) {
        subDropdown.style.display = "none";
        totalDiv.style.display = "none";
        dropdown.style.display = "none";
        button.classList.remove("selected", "main-selected");
        return;
    }

    var mainItems = document.querySelectorAll('.left-buttons button');
    mainItems.forEach(item => {
        if (item !== button && item.classList.contains('selected')) {
            item.classList.remove('selected', 'main-selected');
            hideSubDropdownDesserts(item);
        }
    });

    dropdown.style.display = "flex";
    button.classList.add("selected");
    showSubDropdownDrinks(button, categoryName);

    totalDiv.style.display = "block";
}

// Function to hide the desserts sub-dropdown
function hideSubDropdownDesserts(button) {
    var subDropdown = document.getElementById("dessertsSubDropdown");
    subDropdown.style.display = "none";

    var totalDiv = document.getElementById("totalPrice");
    totalDiv.style.display = "none";

    var dropdown = document.getElementById("dessertsDropdown");
    dropdown.style.display = "none";

    button.classList.remove("selected", "main-selected");
}

// Function to show the desserts sub-dropdown
function showSubDropdownDesserts(mainDropdownItem, mainCategory) {
    var subDropdown = document.getElementById("dessertsSubDropdown");
    var totalDiv = document.getElementById("totalPrice");

    if (mainDropdownItem.classList.contains("main-selected")) {
        subDropdown.style.display = "none";
        mainDropdownItem.classList.remove("main-selected");
        totalDiv.style.display = "none";
        return;
    }

    subDropdown.style.display = "flex";
    subDropdown.innerHTML = "";

    var items;
    switch (mainCategory) {
        case "Hot":
            items = ["Chocoflan", "Churros", "Champurrado"];
            mainDropdownItem.classList.add("main-selected");
            break;
        case "Cold":
            items = ["Dulce de Leche", "Trio of Ice Cream", "Mangonada Sorbet","Vanilla Cheesecake"];
            mainDropdownItem.classList.add("main-selected");
            break;
        default:
            items = [];
    }

    items.forEach(item => {
        var subBox = document.createElement("div");
        subBox.className = "box";
        subBox.innerHTML = item;
        subBox.onclick = function () {
            subBox.classList.toggle("selected");

            if (subBox.classList.contains("selected")) {
                addToSelectedItems(item, getPriceForItem(item)); // Add item to basket
            } else {
                removeFromSelectedItems(item); // Remove item from basket
            }

            var subBoxes = subDropdown.querySelectorAll('.box.selected');
            if (subBoxes.length === 0) {
                mainDropdownItem.classList.remove('main-selected');
                subDropdown.style.display = "none";
            } else {
                mainDropdownItem.classList.add('main-selected');
            }
        };
        subDropdown.appendChild(subBox);
    });

    totalDiv.style.display = "block";
}

// JavaScript for handling "Call Waiter" button click
document.getElementById("callWaiterButton").addEventListener("click", function() {
    this.classList.toggle("waiter-called");
      
    if (this.classList.contains("waiter-called")) {
        this.textContent = "Waiter called";
        fetch('/call_waiter', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({})
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            alert(data.message);
        })
        .catch(error => console.error('Error:', error));
    } else {
        this.textContent = "Call Waiter";
   
        fetch('/remove_call_waiter', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({})
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            alert(data.message);
        })
        .catch(error => console.error('Error:', error));
    }
});

function getPriceForItem(item) {
    // Check if the item exists in the menuItems object
    if (menuItems.hasOwnProperty(item)) {
        return parseFloat(menuItems[item][0]);
    } else {
        // If the item is not found, return 0 
        return 0;
    }
}

function updateSendToKitchenButtonVisibility() {
    var sendToKitchenButton = document.getElementById("sendToKitchenButton");
    var selectedItemsList = document.getElementById("selectedItemsList");
    

    if (selectedItemsList.querySelectorAll("li").length > 0) {
        sendToKitchenButton.style.display = "block";
    } else {
        sendToKitchenButton.style.display = "none"; 
    }
}

// Function to send the selected items to the kitchen database
//function sendToKitchen() {
document.getElementById("sendToKitchenButton").addEventListener("click", function sendToKitchen() {
    var selectedItemsList = document.getElementById("selectedItemsList");
    var items = [];
    var itemNames = [];

    // Extract the items from the selected items list
    selectedItemsList.querySelectorAll("li").forEach(function (li) {
        var parts = li.textContent.split(' x');
        var itemName = parts[0];
        var quantity = parseInt(parts[1]);
        items.push({ item: itemName, quantity: quantity });
        while (quantity >= 1){
        itemNames.push(itemName);
        itemNames.push(menuItems[itemName][1]);
        quantity -= 1; 
        }
    });

    var itemNames = itemNames.join(",");
    document.getElementById("selectedItems").value = itemNames;

    // Make a POST request to send to kitchen
    fetch('/kitchen/insert_orders', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ items: items })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        alert("Items sent to kitchen successfully!");
    })
    .catch(error => console.error('Error:', error));
});

document.addEventListener("DOMContentLoaded", function() {
    // Add event listener to the "Select Table" button
    var selectTableButton = document.getElementById("select-table-button");
    selectTableButton.addEventListener("click", function() {
        // Redirect to the home page
        window.location.href = "/";
    });
});
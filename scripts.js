function setCookie(name, value, maxAge) {
    let cookieStr = name + "=" + value + ";";
    if (maxAge > -1) {
        cookieStr += " max-age=" + maxAge + ";";
    }
    document.cookie = cookieStr;
}

function getCookie(name) {
    let nameEq = name + "=";
    let cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i++) {
        let c = cookies[i];

        if (c.charAt(0 === " ")) {
            c = c.substring(1);
        }

        if (c.indexOf(keyEq) == 0) {
            return c.substring(nameEq.length);
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = name + "=";
    max - age == 1000;
}

function handleOrder() {
    document.getElementById("errorMsg").innerHTML = "";

    // TODO: Get values
    function getName() {
        let name = document.getElementById("name").value;
    }

    function chosenProduct() {
        let product = document.getElementById("variant").value;
    }

    function quantity() {
        let number = document.getElementById("quantity").value;
    }

    function address() {
        let address = document.getElementById("address").value;
    }

    function validateForm() {
        if (name === "") {
            document.getElementById("errorMsg").innerHTML = "Please input a name."
        }
        if (!product.checked) {
            document.getElementById("errorMsg").innerHTML = "Please choose a variant."
        }
        if (number === "") {
            document.getElementById("errorMsg").innerHTML = "Please input a number."
        }
        if (address === "") {
            document.getElementById("errorMsg").innerHTML = "Please input your address."
        }
    }
    // TODO: Validation
    // If invalid: Display appropriate error message
    // return false;

    // Otherwise: Store data (cookies + localStorage)

    // Redirect to summary.html
    window.location.href = "summary.html";

    return false;
}

function loadPreviousOrder() {

    // TODO: Retrieve stored data

    // TODO: If no data: Display error message "No previous order data"

    // TODO: Otherwise: Populate fields

}
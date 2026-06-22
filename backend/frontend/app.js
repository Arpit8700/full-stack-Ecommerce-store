function login() {
    console.log("Login clicked");

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    fetch("http://127.0.0.1:8000/api/token/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Response:", data);

        if (data.access) {
            localStorage.setItem("access_token", data.access);
            alert("Login Success ");
        } else {
            alert("Login Failed ");
        }
    })
    .catch(err => {
        console.log("Error:", err);
        alert("Error occurred during login. Please try again.");
    });
}

function getProducts() {
    let token = localStorage.getItem("access_token");

    console.log("TOKEN:", token);

    fetch("http://127.0.0.1:8000/api/products/", {
        method: "GET",
        headers: {
            "Authorization": 'Bearer${token}'
        }
    })
    .then(res => res.json())
    .then(data => {
        console.log("Products:", data);

        let list = document.getElementById("productList");
        list.innerHTML = "";

        data.forEach(product => {

            list.innerHTML += `
<li>
    ${product.name} - ₹${product.price}

    <button onclick="addToCart(${product.id})">
        Add to Cart
    </button>

    <button onclick="viewProduct(${product.id})">
        View Details
    </button>
</li>
`;
        });
    });
}

function addToCart(productId) {
    let token = localStorage.getItem("access_token");

    console.log("TOKEN:", token);

    fetch("http://127.0.0.1:8000/api/cart/add/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
            product: productId,
            quantity: 1
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Cart:", data);
        console.log("FIRST ITEM = ", data[0]);
        console.log(data[0]);
        alert("Added to Cart ");
    })
    .catch(err => {
        console.log("Error:", err);
    });
}

function viewCart() {
    let token = localStorage.getItem("access_token");

    fetch("http://127.0.0.1:8000/api/cart/", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })
    .then(res => res.json())   
    .then(data => {
        console.log("Cart Data:", data);

        let list = document.getElementById("cartList");
        list.innerHTML = "";

        let items = [];

        // handle different response formats
        if (Array.isArray(data)) {
            items = data;
        } 
        else if (data.products) {
            items = data.products;
        } 
        else if (data.user) {   
            items = data.user;
        }

        // empty cart check
        if (items.length === 0) {
            list.innerHTML = "<li>Cart is empty</li>";
            return;
        }

        // render cart items
        items.forEach(item => {
            list.innerHTML += `
                <li>
                    Product: ${item.product_name || item.product || "Unknown"}
                    | Qty: ${item.quantity || 1}
                </li>
            `;
        });
    })
    .catch(err => {
        console.log("Error:", err);
    });
}

function viewOrders() {

    fetch("http://127.0.0.1:8000/api/orders/")
    .then(res => res.json())
    .then(data => {
        console.log("Orders:", data);
    });
}

function placeOrder() {

    let token = localStorage.getItem("access_token");

    fetch("http://127.0.0.1:8000/api/orders/create/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            user: 4,
            total_price: 1000
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Order:", data);
        alert("Order Placed Successfully");
    })
    .catch(err => {
        console.log(err);
    });

}


function viewProduct(id) {

    fetch(`http://127.0.0.1:8000/api/products/${id}/`)
    .then(res => res.json())
    .then(data => {

        console.log("Product Detail:", data);

        document.getElementById("productDetails").innerHTML = `
            <h3>Product Details</h3>

            <p><b>ID:</b> ${data.id}</p>

            <p><b>Name:</b> ${data.name}</p>

            <p><b>Price:</b> ₹${data.price}</p>
        `;
    });
}
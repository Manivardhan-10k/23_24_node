const handleSubmit = async (e) => {
    e.preventDefault(); // Corrected case issue

    // Get input values inside the function to get the latest values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let city = document.getElementById("city").value;
    let mobile = document.getElementById("mobile").value;
    let age = document.getElementById("age").value;
    let password = document.getElementById("password").value;

    let data = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, mobile, password, age, city }),
    });

    let res = await data.json();
    console.log(res);
};

// Attach event listener to the form
document.querySelector("form").addEventListener("submit", handleSubmit);

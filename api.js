fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .then(data => {
        console.log("Name:", data.name);
        console.log("Email:", data.email);
    });
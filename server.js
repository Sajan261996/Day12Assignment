const express = require('express');
const app = express();

app.use(express.json());

app.use(express.static("public"));

app.get("/weather/:city", (req, res) => {
    const cityName = req.params.city;

    const jsonResponse = {
        city: cityName,    
        temp: "30°C"
    };

    res.json(jsonResponse);
});

let users = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Ankita" }
];

app.get("/api/users", (req, res) => {
    res.json(users);
});

app.post("/api/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);

    res.status(201).json({
        message: "User added successfully",
        user: newUser
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

const express = require("express");
const fs = require("fs");
const app = express();
const port = 8080;

// Middleware  
app.use(express.json());

const file = "./data.json"; 


//Ensure file exists
if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify([]));
}


//Read data
const readData = () => {
    try {
        const data = fs.readFileSync(file, "utf-8");
        return JSON.parse(data || "[]");
    } catch (err) {
        return [];
    }
};


const writeData = (data) => {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

// CRUD
// Create Read Update Delete
//CREATE API
app.post("/users", (req, res) => {
    console.log(req.body);

    if (!req.body || !req.body.name || !req.body.email) {
        return res.status(400).json({
            message: "Name and Email are required"
        });
    }

    const users = readData();

    const newUser = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email
    };

    users.push(newUser);
    writeData(users);

    res.json({ message: "User created", user: newUser });
});


// Read || Display all data
app.get("/users", (req, res) => {
    const users = readData();
    res.json(users);
});

// Display Single Data
app.get("/users/:id", (req, res) => {
    const users = readData();
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
});


// Update 
app.put("/users/:id", (req,res)=>{
    const users = readData();
    const idx = users.findIndex(key=> key.id == req.params.id);  
    if(idx === -1){
        return res.status(404).json({message: "User not found"});
    }
    users[idx]= {
        ...users[idx],
        name:req.body.name || users[idx].name,
        email: req.body.email || users[idx].email,
    }
    writeData(users);
    res.json({message: "User updated", user: users[idx]});
})

// Delete API
app.delete("/users/:id", (req,res)=>{
    const users = readData();

    const newUsers = users.filter(key => key.id
        != req.params.id)
    if(users.length === newUsers){
        return res.status(404).json({message: "User not found"})
    }
    writeData(newUsers)
    res.json({message: "User is deleted"})
})


app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
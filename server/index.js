const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Import model
const Recipe = require("./models/Recipe");

// ✅ MongoDB connect
mongoose.connect(
  "mongodb+srv://jamunarani908_db_user:GJ934467@cluster0.1akpnbh.mongodb.net/recipebox?retryWrites=true&w=majority"
)
.then(() => {
  console.log("🔥 DB connected");
})
.catch(err => {
  console.log("❌ DB error:", err);
});

// ✅ ROOT route
app.get("/", (req, res) => {
  res.send("Server is running 🔥");
});

// ✅ TEST route
app.get("/test", (req, res) => {
  res.send("API working 🚀");
});

// ✅ ADD recipe
app.post("/add", async (req, res) => {
  try {
    const recipe = new Recipe(req.body);
    await recipe.save();
    res.send("Recipe added 🔥");
  } catch (err) {
    res.status(500).send(err);
  }
});

// ✅ GET all recipes
app.get("/recipes", async (req, res) => {
  try {
    const data = await Recipe.find();
    res.json(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

// ✅ UPDATE recipe
app.put("/update/:id", async (req, res) => {
  try {
    await Recipe.findByIdAndUpdate(req.params.id, req.body);

    res.send("Recipe updated ✏️");
  } catch (err) {
    res.status(500).send(err);
  }
});

// ✅ DELETE recipe
app.delete("/delete/:id", async (req, res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);
    res.send("Recipe deleted 🗑️");
  } catch (err) {
    res.status(500).send(err);
  }
});

// ✅ Server start
app.listen(5000, () => {
  console.log("Server started on port 5000");
});
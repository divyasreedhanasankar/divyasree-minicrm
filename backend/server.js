

const express = require("express"); 
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend placeholder");
});



app.listen(5000, () => {
  console.log("Backend server running");
});

const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.static("public"));

app.get("/health", (req, res) => {
    res.send("Application is healthy");
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});

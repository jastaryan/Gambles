import express from "express";

const app = express();

app.use(express.json());

app.use("/", (req, res) => {
    res.json({ message: "server running" });

});

app.listen(port, () => {
  console.log(`Server is running on PORT:${port}`);
});
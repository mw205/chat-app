const express = require(`express`);
const mongoose = require("mongoose");
const chatRouter = require("./routers/chatRouter");

const app = express();

const PORT = 3000;
app.use(express.json());
app.use(express.static("public"));
mongoose
  .connect("mongodb://localhost:27017/chatapp")
  .then(() => console.log("connected to mongodb"))
  .catch((err) => console.error("Couldn't connect to mongodb"));

app.use("/api/chat", chatRouter);
app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});

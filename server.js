const express = require("express");
const app = express();

const logger = require("./middlewares/logger");
const noRoutes = require("./routes/no.routes");

const PORT = process.env.PORT || 3000;

// global middleware
app.use(logger);

// register routes
app.use("/", noRoutes);

app.listen(PORT, () => {
  console.log(`NaaS running on port ${PORT}`);
});

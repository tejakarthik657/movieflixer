import express from "express";

const app = express();

app.use(express.json());

import routes from "./routes/index.js";
import requestId from "./middleware/requestId.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

app.use(requestId);
app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);

export default app;
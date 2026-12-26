import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import { errorHandler } from "./middlewares/error.handler";
import routes from "./routes";

const app = express();

app.use(helmet()); // security headers
app.use(cors({ origin: env.corsOrigins }));
app.use(morgan("tiny")); // request logs (method, URL, status, time)
// Webhooks need the raw bytes, so this must come before express.json().
app.use("/webhooks", express.raw({ type: "application/json", limit: "1mb" }));
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));

app.use(routes);

app.use(errorHandler); // always last

app.listen(env.port, (error) => {
	if (error) throw error;
	console.log(`Server is running on port ${env.port}`);
});

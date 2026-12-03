import { app } from "./app.js";

const port = Number(process.env.PORT) || 3000; // Render injects PORT

app.listen(port, () => {
  console.log(`CV site running on http://localhost:${port}`);
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is not set: the page works, but the chat will return 503.");
  }
});

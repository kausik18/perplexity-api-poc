import dotenv from "dotenv";
import { askPerplexity, askGemini } from "./perplexity.js";
dotenv.config();

async function runPOC() {
  const query = "What is SEO and why is it important for websites?";

  console.log("Sending query to Perplexity/Gemini...");
  //const response = await askPerplexity(query);
  const response = await askGemini(query);

  console.log("\nPerplexity/Gemini Response:\n");
  console.log(response);
}

runPOC();

import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, 
});

async function run() {
  const models = await client.models.list();
  console.log(models.data.map(m => m.id));
}

run();

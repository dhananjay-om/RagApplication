
import readline from 'node:readline/promises';
import Groq from "groq-sdk";
import { vectorStore } from './prepare.js';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
export  async function chat(){
    const rl= readline.createInterface({input: process.stdin, output: process.stdout});
    
    while (true) {
        const question = await rl.question("You: ");
        if (question.toLowerCase() === "bye") {
            console.log("Exiting chat...");
            break;
        }


        //console.log(question);

        // Retrieve relevant documents from vector DB

       const relevantchunks= await vectorStore.similaritySearch(question, 3);
       const context = relevantchunks.map((chunk)=> chunk.pageContent).join("\n");
      
      const SYSTEM_PROMPT= `You are a helpful customer support assistant. Use the following context to answer the question.
      If you don't know the answer, just say that you don't know. Do not try to make up an answer.
      Context: ${context}
      `;
    
       const userQuery= `Question: ${question}
       Relevant Context: ${context}
       Answer:`;
        const completion = await groq.chat.completions.create({
            messages: [
            {
                role: "system",
                content: SYSTEM_PROMPT,
            },
            {
                role: "user",
                content: userQuery,
            },
            ],
            model: "openai/gpt-oss-20b",
        });

        console.log("Assistant: ", completion.choices[0].message.content);

    }


    rl.close();
    



}

chat();
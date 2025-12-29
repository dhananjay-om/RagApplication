/**
 *  Stage 1:Indexing
 * 1. Load the document -pdf, docx, txt, etc. => completed  
 * 2.chunk the document
 * 3.Generate embeddings for each chunk 
 * 4.Store the embeddings in a vector database
 * 
 * Stage 2: Using chatbot
 * 1. Setup LLM
 * 2. Add Retrival step 
 * 3. Pass input  + relevent info from vector DB to LLM
 * 4. Get response from LLM and return to user
 */

import { indexTheDocument } from "./prepare.js";

const filePath = './company_policy.pdf';
indexTheDocument(filePath);
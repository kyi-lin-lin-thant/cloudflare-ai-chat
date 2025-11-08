# Juri AI Chat — Cloudflare Workers AI Demo

This small project is built to explore Cloudflare's AI tools and show how a chat application can run entirely on Workers.  
It connects a simple web chat to Cloudflare’s Llama 3.3 model and keeps memory using KV storage.

## 🌐 Features
- AI responses powered by Cloudflare Workers AI  
- Conversation memory stored with Cloudflare KV  
- Lightweight, responsive chat UI built with plain HTML + JavaScript  
- Cloudflare Worker handles coordination between user, model, and storage  

## ⚙️ How it works
1. User types a message in the chat box.  
2. The Worker receives the message and sends it to the Llama 3.3 model.  
3. The model reply and the user message are both saved in KV storage.  
4. The chat UI shows the updated conversation history.  

## 🧠 Tech Stack
- Cloudflare Workers  
- Workers AI (Llama 3.3)  
- KV Storage for memory  
- HTML + JS (Frontend)

## 🚀 Why I built this
I wanted to understand how Cloudflare’s edge AI and storage can work together to create lightweight, fast web experiences.  
This project helped me practice serverless deployment, API handling, and state management using Cloudflare’s platform.

## 🪄 Run locally
```bash
wrangler dev

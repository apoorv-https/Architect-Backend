# ⚡ Architect Backend - Website Generation API

## 🌟 Overview

The **Architect Backend** powers the API that transforms text prompts into complete website code using Groq LLM. This service processes natural language requests and returns structured HTML, CSS, and JavaScript code for instant website generation.

## 💻 Tech Stack

- Express.js
- Groq API
- Node.js

## 📥 Installation

1. **Install dependencies**
    ```bash
    npm install
    ```

2. **Setup environment variables**
    Create a `.env` file:
    ```
    GROQ_API_KEY=your-groq-api-key
    GROQ_MODEL=llama-3.1-70b-versatile
    PORT=3000
    ```

3. **Run the server**
    ```bash
    npm run start


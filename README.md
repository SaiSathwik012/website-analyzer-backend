# Website Analyzer Backend

A Node.js backend API for analyzing websites using OpenAI and storing data in Supabase.  

Deployed on [Render](https://website-analyzer-backend-btpg.onrender.com/).

---

## 🚀 Setup

1. Copy `.env.example` to `.env` and fill in the required values:

.env file
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
OPENAI_API_KEY=your_openai_api_key
2.  Install dependencies:

npm install

3. Create the required table in Supabase using db/init.sql in the Supabase SQL editor.

4. Run the development server:
   npm run dev
   The backend will run locally at http://localhost:3000/



1. Analyze Website

Endpoint: POST /api/websites/analyze

Body (JSON):
{
  "url": "https://example.com"
}
Response:

{
  "analysis": "Analysis results here"
}

Get All Websites

Endpoint: GET /api/websites

Response:
[
  {
    "id": 1,
    "url": "https://example.com",
    "analysis": "..."
  }
]

Get Single Website

Endpoint: GET /api/websites/:id

Response:

{
  "id": 1,
  "url": "https://example.com",
  "analysis": "..."
}

4. Update Website

Endpoint: PUT /api/websites/:id

Body (JSON):

{
  "url": "https://example.com",
  "analysis": "Updated analysis"
}


Response:

{
  "id": 1,
  "url": "https://example.com",
  "analysis": "Updated analysis"
}

5. Delete Website

Endpoint: DELETE /api/websites/:id

Response:

{
  "message": "Website deleted successfully"
}


Exampele POST Data 
[
  {
    "id": "296e421c-4b2a-4cf6-aba8-b785fd2b2ede",
    "url": "https://www.geeksforgeeks.org/",
    "brand_name": null,
    "description": "Your All-in-One Learning Portal. It contains well written, well thought and well explained computer science and programming articles, quizzes and practice/competitive programming/company interview Questions.",
    "created_at": "2025-08-17T09:47:34.575641+00:00",
    "brand": "GeeksforGeeks | Your All-in-One Learning Portal",
    "enhanced_description": "Your comprehensive learning portal features expertly crafted articles on computer science and programming, along with quizzes and practice questions for competitive programming and job interviews."
  },
  {
    "id": "e024500d-a785-4cf9-965c-98078c0e4229",
    "url": "https://www.instagram.com/",
    "brand_name": null,
    "description": "Create an account or log in to Instagram - Share what you're into with the people who get you.",
    "created_at": "2025-08-17T09:33:36.866091+00:00",
    "brand": "Instagram",
    "enhanced_description": "Log in or create an Instagram account to connect and share your interests with like-minded individuals."
  },
  {
    "id": "7706d7db-873b-43ea-96b8-bd57a9e5e914",
    "url": "https://www.geeksforgeeks.org/",
    "brand_name": null,
    "description": "Your All-in-One Learning Portal. It contains well written, well thought and well explained computer science and programming articles, quizzes and practice/competitive programming/company interview Questions.",
    "created_at": "2025-08-17T09:30:29.505531+00:00",
    "brand": "GeeksforGeeks | Your All-in-One Learning Portal",
    "enhanced_description": "Comprehensive Learning Portal for Computer Science. Access expertly crafted articles, quizzes, and practice questions for programming, competitive programming, and technical interviews."
  }
]

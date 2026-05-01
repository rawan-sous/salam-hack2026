from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from groq import Groq
from fastapi.middleware.cors import CORSMiddleware

client = Groq(api_key="your_api")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
       "http://localhost:8080", 
        "http://127.0.0.1:8080"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models (what React sends)
class Subscription(BaseModel):
    name: str
    usage: str
    status: str


class User(BaseModel):
    income: float
    totalSpending: float
    wastedMoney: float
    balance: float
    subscriptions: List[Subscription]


#  AI function
def generate_ai_insights(user):
    prompt = f"""
You are a financial assistant.
Rules:
- Return ONLY 3  recommendations
- No markdown (no *, no -, no **)
Analyze this user:

Income: {user['income']}€
Total spending: {user['totalSpending']}€
Wasted money: {user['wastedMoney']}€
Balance: {user['balance']}€

Subscriptions:
{[(s['name'], s['usage'], s['status']) for s in user['subscriptions']]}

Give exactly 3 short, clear recommendations.
Focus on saving money and reducing waste.
"""

    completion = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[
            {"role": "system", "content": "You are a smart financial advisor."},
            {"role": "user", "content": prompt}
            
        ],
        temperature=0.7,
        max_completion_tokens=400,
        stream=False
    )

    return completion.choices[0].message.content


#  API endpoint
@app.post("/insights")
def get_insights(user: User):
    insights = generate_ai_insights(user.dict())
    return {"insights": insights}
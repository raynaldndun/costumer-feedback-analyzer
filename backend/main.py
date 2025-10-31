
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from model import analyze_sentiment


app = FastAPI()

# CORS Middleware (Fitur 5)
origins = ["http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Model untuk Request Body
class Feedback(BaseModel):
    text: str

# Endpoint POST /predict (Detail API)
@app.post("/predict")
def predict_sentiment(feedback: Feedback):
    result = analyze_sentiment(feedback.text)
    return result
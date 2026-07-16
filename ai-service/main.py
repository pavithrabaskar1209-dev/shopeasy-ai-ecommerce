"""
main.py -- Python FastAPI AI microservice
Idhu Node.js backend kooda separate-a run aagum. Recommendation + smart search
features ithula irukku.

Run panna: uvicorn main:app --reload --port 8000
"""

import os
import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pandas as pd
from dotenv import load_dotenv

load_dotenv()

NODE_API_URL = os.getenv("NODE_API_URL", "http://127.0.0.1:5000/api")

app = FastAPI(title="E-Commerce AI Service")

# React frontend-la irundhu call panna CORS allow pannuvom
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def fetch_products():
    """Node.js backend-la irundhu ella products-um fetch pannum function"""
    try:
        response = requests.get(f"{NODE_API_URL}/products", timeout=5)
        response.raise_for_status()
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Could not fetch products from Node API: {e}")


@app.get("/")
def home():
    return {"message": "AI Service is running"}


@app.get("/recommend/{product_id}")
def recommend(product_id: str, top_n: int = 4):
    """
    Content-based recommendation.
    Concept: Product oda 'name + description + category' text-a vachu,
    TF-IDF (word importance score) calculate panni, cosine similarity
    (rendu products எவ்வளவு ஒரே மாதிரி nu measure panra formula) use panni
    close products-a recommend pannuvom.
    """
    products = fetch_products()
    if not products:
        return {"recommendations": []}

    df = pd.DataFrame(products)
    if "_id" not in df.columns:
        raise HTTPException(status_code=500, detail="Unexpected product data format")

    df["text"] = df["name"].fillna("") + " " + df["category"].fillna("") + " " + df["description"].fillna("")

    vectorizer = TfidfVectorizer(stop_words="english")
    tfidf_matrix = vectorizer.fit_transform(df["text"])

    if product_id not in df["_id"].values:
        raise HTTPException(status_code=404, detail="Product not found")

    idx = df.index[df["_id"] == product_id][0]
    similarity_scores = cosine_similarity(tfidf_matrix[idx], tfidf_matrix).flatten()

    similar_indices = similarity_scores.argsort()[::-1]
    similar_indices = [i for i in similar_indices if i != idx][:top_n]

    recommendations = df.iloc[similar_indices][["_id", "name", "price", "category", "image"]].to_dict(orient="records")
    return {"recommendations": recommendations}


@app.get("/search")
def smart_search(q: str):
    """
    Smart search endpoint.
    Concept: User oru phrase type pannuna (e.g. "cheap red shoes"), adha
    keyword-based-a break panni, name/description/category kooda TF-IDF
    similarity check panni, best matching products-a return pannuvom.
    Idhu simple NLP-based search — plain keyword match-a vida better result kudukum.
    """
    products = fetch_products()
    if not products:
        return {"results": []}

    df = pd.DataFrame(products)
    df["text"] = df["name"].fillna("") + " " + df["category"].fillna("") + " " + df["description"].fillna("")

    corpus = df["text"].tolist() + [q]
    vectorizer = TfidfVectorizer(stop_words="english")
    tfidf_matrix = vectorizer.fit_transform(corpus)

    query_vector = tfidf_matrix[-1]
    product_vectors = tfidf_matrix[:-1]

    similarity_scores = cosine_similarity(query_vector, product_vectors).flatten()
    df["score"] = similarity_scores

    results = df[df["score"] > 0].sort_values(by="score", ascending=False)
    results = results[["_id", "name", "price", "category", "image", "score"]].to_dict(orient="records")

    return {"results": results}

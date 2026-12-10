from fastapi import FastAPI, UploadFile, File, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from ai_pipeline import ai_model
import time

app = FastAPI(title="YouTube Copyright Risk API")

# Allow CORS for local frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "YouTube Copyright Risk API is running"}

@app.post("/api/analyze")
async def analyze_video(file: UploadFile = File(...)):
    """
    Mock endpoint to analyze an uploaded video/audio file.
    In a real system, you would save this file temporarily, pass the path 
    to the AI pipeline for processing, and return the predicted results.
    """
    # Simulate processing time for the uploaded file
    time.sleep(1.5)
    
    # Read a chunk to pretend we process it
    contents = await file.read()
    
    # Run the mock Random Forest pipeline
    extracted_features = ai_model.extract_features(contents)
    prediction = ai_model.predict_risk(extracted_features)
    
    return {
        "filename": file.filename,
        "content_type": file.content_type,
        "prediction_result": prediction,
        "suggestions": get_suggestions(prediction["risk_level"], extracted_features)
    }

def get_suggestions(risk_level: str, features: dict) -> list[str]:
    """Generate dynamic suggestions based on detected risk features."""
    suggestions = []
    
    if risk_level == "Low":
        suggestions.append("Upload should be fine. Consider adding standard copyright disclaimers if needed.")
        return suggestions
        
    if features.get("background_music_detected"):
        suggestions.append("Replace background music with copyright-free alternatives from YouTube Audio Library.")
    
    if features.get("clip_reuse_percentage", 0) > 20:
        suggestions.append(f"High clip reuse detected ({features['clip_reuse_percentage']:.1f}%). Shorten clips to less than 5 seconds each.")
        
    if features.get("voice_to_music_ratio", 1.0) < 1.0:
        suggestions.append("Add more original narration. Voice is currently overshadowed by background music.")
        
    if features.get("known_copyrighted_melodies_matches", 0) > 0:
        suggestions.append("Specific copyrighted melodies detected. Remove exact audio segments, or use royalty-free assets.")
        
    if not suggestions:
        suggestions.append("General high risk detected. Review 'Fair Use' policies before uploading.")
        
    return suggestions

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)

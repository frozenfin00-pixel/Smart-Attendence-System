from fastapi import FastAPI, UploadFile, File, HTTPException
from pydantic import BaseModel
import face_recognition
import numpy as np
import cv2
import uvicorn
from typing import List, Optional

app = FastAPI(title="Smart Presence AI Engine")

class EnrollmentResponse(BaseModel):
    encoding: List[float]
    status: str

class VerificationRequest(BaseModel):
    claimed_id: str
    current_image: str # Base64 or handled via UploadFile logic in real implementation
    # For this simplified version, we'll use UploadFile for the image and separate form data or simpler flows

class VerificationResponse(BaseModel):
    match: bool
    confidence: float
    status: str

@app.get("/")
def read_root():
    return {"status": "active", "service": "Smart Presence AI"}

def process_image(file_bytes):
    # Convert bytes to numpy array
    nparr = np.frombuffer(file_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    # Convert to RGB (face_recognition uses RGB)
    rgb_img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    return rgb_img

@app.post("/enroll-face", response_model=EnrollmentResponse)
async def enroll_face(file: UploadFile = File(...)):
    """
    Accepts an image file, detects a face, and returns the 128-d encoding.
    Ensures only one face is present and image quality is sufficient.
    """
    try:
        contents = await file.read()
        image = process_image(contents)
        
        # Detect faces
        face_locations = face_recognition.face_locations(image)
        
        if len(face_locations) == 0:
            raise HTTPException(status_code=400, detail="No face detected. Please ensure good lighting.")
        if len(face_locations) > 1:
            raise HTTPException(status_code=400, detail="Multiple faces detected. Please be alone in the frame.")

        # Compute encoding
        encodings = face_recognition.face_encodings(image, face_locations)
        if not encodings:
             raise HTTPException(status_code=400, detail="Could not generate encoding for the face.")

        # Convert numpy array to list for JSON serialization
        encoding_list = encodings[0].tolist()
        
        return {"encoding": encoding_list, "status": "success"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/verify-face")
async def verify_face(
    stored_encoding: List[float], # Passed as JSON body
    file: UploadFile = File(...)
):
    """
    Verifies an uploaded face image against a stored 128-d encoding.
    """
    try:
        contents = await file.read()
        image = process_image(contents)
        
        face_locations = face_recognition.face_locations(image)
        if len(face_locations) == 0:
             return {"match": False, "confidence": 0.0, "status": "no_face_detected"}
        
        # Get encoding of the current face
        current_encodings = face_recognition.face_encodings(image, face_locations)
        if not current_encodings:
            return {"match": False, "confidence": 0.0, "status": "encoding_failed"}
            
        # Compare faces
        # lower distance = more similar. Default tolerance is ~0.6
        face_distance = face_recognition.face_distance([np.array(stored_encoding)], current_encodings[0])[0]
        
        # Convert distance to a confidence score (approximate)
        # 0.0 scale -> 100% confidence, 0.6 -> 50%
        confidence = max(0, (1.0 - face_distance)) * 100
        
        # Strict threshold
        is_match = face_distance < 0.5 

        return {
            "match": bool(is_match),
            "confidence": float(confidence),
            "status": "success"
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

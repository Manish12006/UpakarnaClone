import subprocess
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


OLLAMA_PATH = r"C:\Users\ghans\AppData\Local\Programs\Ollama\ollama.exe"  


class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        print("Received message from React:", request.message)  

        
        result = subprocess.run(
            [OLLAMA_PATH, "run", "llama2", request.message],
            capture_output=True, text=True
        )

        print("Raw Response:", result.stdout)  

        
        if result.stdout:
            return {"reply": result.stdout.strip()}
        else:
            return {"error": "No response from Llama 2"}

    except Exception as e:
        print("Error:", str(e)) 
        return {"error": str(e)}

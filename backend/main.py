from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"status": "WorldView backend is live", "data_streams": 0}
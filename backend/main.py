from config import settings
from fastapi import FastAPI,Request
from app.database import get_session,engine
from contextlib import asynccontextmanager
from sqlalchemy import text
from app.user.router.user_router import user
from app.models import Restaurant,User
from fastapi.middleware.cors import CORSMiddleware




@asynccontextmanager
async def lifespan(app:FastAPI):
    async with engine.begin() as conn:
        await conn.execute(text("SELECT 1"))

    yield
    await engine.dispose()


app=FastAPI(lifespan=lifespan)

origins=[
    "http://localhost:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(user)
@app.get("/info")
async def info():
    return {"status":"OK"}


@app.post("/test")
async def test(request:Request):
    data=await request.json()

    print(data)
    return data
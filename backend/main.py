from contextlib import asynccontextmanager

from app.database import engine
from app.restaurant.router.restaurant_router import restaurant
from app.user.router.user_router import user
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.execute(text("SELECT 1"))

    yield
    await engine.dispose()


app = FastAPI(lifespan=lifespan)

origins = ["http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user)
app.include_router(restaurant)


@app.get("/info")
async def info():
    return {"status": "OK"}


@app.post("/test")
async def test(request: Request):
    data = await request.json()

    print(data)
    return data

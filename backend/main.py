from config import settings
from fastapi import FastAPI
from app.database import get_session,engine
from contextlib import asynccontextmanager
from sqlalchemy import text






@asynccontextmanager
async def lifesapn(app:FastAPI):
    async with engine.begin() as conn:
        await conn.execute(text("SELECT 1"))

    yield
    await engine.dispose()


app=FastAPI(lifespan=lifesapn)


@app.get("/info")
async def info():
    return {"staus":"OK"}
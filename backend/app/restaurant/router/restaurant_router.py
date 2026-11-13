from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.restaurant.shemas.restaurant_shema import RestaurantCreate,RestaurantResponse
from app.database import get_session
from app.user.depends.depends import get_current_user
from typing import Annotated
from app.user.models.user_model import User

restaurant=APIRouter(tags=["Restaurant"])


@restaurant.post("/restaurant",response_model=RestaurantResponse ,status_code=status.HTTP_201_CREATED)
async def create_restaurant(data:RestaurantCreate,user:Annotated[User,Depends(get_current_user)],db:AsyncSession=Depends(get_session)):
    pass

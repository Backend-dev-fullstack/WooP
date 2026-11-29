from typing import Annotated

from fastapi import APIRouter, Depends, Query

# from admin.routers.admin_routers import db_session
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_session
from app.restaurant.model.restaurant_model import Restaurant
from app.restaurant.shemas.restaurant_shema import RestaurantResponse

restaurant_admin = APIRouter()


@restaurant_admin.get("/restaurants", response_model=list[RestaurantResponse])
async def get_all(
    db: Annotated[AsyncSession, Depends(get_session)],
    is_visible: Annotated[bool | None, Query()] = None,
    limit: int = 10,
    offset: int = 0,
):
    stmt = select(Restaurant)
    if is_visible is None:
        stmt = (
            select(Restaurant)
            .order_by(Restaurant.created_at)
            .limit(limit)
            .offset(offset)
        )

    stmt = select(Restaurant).where(Restaurant.is_visible.is_(is_visible))

    result = await db.execute(stmt)
    restaurants = result.scalars().all()
    return restaurants


@restaurant_admin.patch(
    "/restaurants/{restaurant_id}", response_model=RestaurantResponse
)
async def restaurants_visibility(
    db: Annotated[AsyncSession, Depends(get_session)], restaurant_id: int
):

    result = await db.execute(select(Restaurant).where(Restaurant.id == restaurant_id))
    restaurant = result.scalar_one_or_none()

    if restaurant is None:
        raise

    restaurant.is_visible = not restaurant.is_visible

    await db.commit()
    return restaurant


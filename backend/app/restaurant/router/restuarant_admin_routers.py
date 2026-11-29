from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_session
from app.dish.model.dish import Dish
from app.dish.schemas.dish_schemas import DishResponse
from app.user.depends.depends import chek_dish_in_restaurant

restaurant_admin = APIRouter(tags=["AdminRestaurant"])


@restaurant_admin.patch(
    "/{restaurant_id}/dishes/{dish_id}", response_model=DishResponse
)
async def set_vidibility_dish(
    db: Annotated[AsyncSession, Depends(get_session)],
    dish: Annotated[Dish, Depends(chek_dish_in_restaurant)],
):

    dish.is_active = not dish.is_active
    try:
        await db.commit()
    except Exception:
        await db.rollback()
        raise ()
    return dish

from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database import get_session
from app.dish.model.dish import Dish
from app.restaurant.model.restaurant_model import Restaurant
from app.security.jwt_services import get_data_token
from app.user.models.user_model import User

security = HTTPBearer()


async def get_token(token: Annotated[HTTPAuthorizationCredentials, Depends(security)]):
    return token.credentials


async def get_current_user(
    token: Annotated[str, Depends(get_token)],
    db: Annotated[AsyncSession, Depends(get_session)],
) -> User:
    try:
        payload = get_data_token(token, expected_type="access")
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token"
        )

    user_id = int(payload.sub)
    stmt = select(User).where(User.id == user_id)
    result = await db.execute(stmt)
    user = result.scalar_one_or_none()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found"
        )
    return user


async def check_is_admin(
    user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_session)],
) -> User:

    if not user.is_admin:
        raise HTTPException(status_code=403, detail="Недостаточно прав!")

    else:
        return user


async def check_owner_restuarant(
    user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_session)],
    restaurant_id: int,
) -> Restaurant:

    result = await db.execute(
        select(Restaurant).where(
            Restaurant.id == restaurant_id, Restaurant.owner_id == user.id
        )
    )
    restaurant = result.scalar_one_or_none()

    if not restaurant:
        raise HTTPException(status_code=404, detail="Ресторан не найден")

    return restaurant


async def chek_dish_in_restaurant(
    dish_id: int,
    restaurant: Annotated[Restaurant, Depends(check_owner_restuarant)],
    db: Annotated[AsyncSession, Depends(get_session)],
):

    stmt = (
        select(Dish)
        .where(Dish.id == dish_id, Dish.restaurant_id == restaurant.id)
        .options(selectinload(Dish.dish_variants))
    )
    result = await db.execute(stmt)
    dish = result.scalar_one_or_none()
    if dish is None:
        raise HTTPException(status_code=404, detail="Блюдо не найдено!")
    return dish

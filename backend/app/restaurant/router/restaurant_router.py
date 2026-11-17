from typing import Annotated
from uuid import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_session
from app.restaurant.model.restaurant_model import Restaurant
from app.restaurant.services.slug import make_slug
from app.restaurant.shemas.restaurant_shema import RestaurantCreate, RestaurantResponse
from app.user.depends.depends import get_current_user
from app.user.models.user_model import User

restaurant = APIRouter(tags=["Restaurant"])


@restaurant.post(
    "/restaurant",
    response_model=RestaurantResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_restaurant(
    data: RestaurantCreate,
    user: Annotated[User, Depends(get_current_user)],
    db: AsyncSession = Depends(get_session),
):
    address_in_data = f"г.{data.city} ул.{data.street} {data.house_number}"
    stmt = select(Restaurant).where(
        Restaurant.name == data.name, Restaurant.address == address_in_data
    )
    result = await db.execute(stmt)
    restaurant = result.scalar()

    if restaurant is not None:
        raise HTTPException(status_code=409, detail="Restuarant is exsist")
    slug_ = make_slug(data.name)
    alt_slug = f"{slug_}-{str(uuid.uuid4())}"

    for i in range(2):
        current_slug = slug_ if i == 0 else alt_slug
        new_restuarant = Restaurant(
            owner_id=user.id,
            name=data.name,
            description=data.description,
            phone_number=data.phone_number,
            slug=current_slug,
            address=address_in_data,
        )
        try:
            db.add(new_restuarant)
            await db.flush()
            if i == 1:
                new_restuarant.slug = f"{slug_}-{new_restuarant.id}"

            await db.commit()
            await db.refresh(new_restuarant)
        except IntegrityError as e:
            await db.rollback()
            origrinal_error = e.orig.__cause__
            sqlstate = getattr(origrinal_error, "sqlstate", None)
            constrain = getattr(origrinal_error, "constraint_name", None)
            if sqlstate == "23505" and constrain == "uq_restaurants_slug":
                continue
            else:
                raise HTTPException(
                    status_code=409, detail="не удалось подобрать уникальный slug"
                )

        return new_restuarant
    raise HTTPException(status_code=409, detail="Не удалось подобрать уникальный slug")

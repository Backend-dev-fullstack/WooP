from typing import Annotated
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database import get_session
from app.restaurant.model.restaurant_model import Restaurant
from app.restaurant.router.restuarant_admin_routers import restaurant_admin
from app.restaurant.services.slug import make_slug
from app.restaurant.shemas.restaurant_shema import (
    RestaurantCreate,
    RestaurantResponse,
    UpdateRestuarant,
)
from app.user.depends.depends import get_current_user
from app.user.models.user_model import User

restaurant = APIRouter(tags=["Restaurant"])
restaurant.include_router(restaurant_admin)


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
    user_id = user.id
    if restaurant is not None:
        raise HTTPException(status_code=409, detail="Restuarant is exsist")
    slug_ = make_slug(data.name)
    alt_slug = f"{slug_}-{(uuid4())}"

    for i in range(2):
        current_slug = slug_ if i == 0 else alt_slug
        new_restuarant = Restaurant(
            owner_id=user_id,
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


@restaurant.get("/me/restaurants", response_model=list[RestaurantResponse])
async def all_restuarants(
    user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_session)],
):

    result = await db.execute(select(Restaurant).where(Restaurant.owner_id == user.id))
    restaurants = result.scalars().all()

    return restaurants


@restaurant.get("/me/restaurants/{restaurant_id}", response_model=RestaurantResponse)
async def get_restaurant(
    user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_session)],
    restaurant_id: int,
):
    result = await db.execute(
        select(Restaurant).where(
            Restaurant.id == restaurant_id, Restaurant.owner_id == user.id
        )
    )
    restaurant = result.scalar_one_or_none()

    if restaurant is None:
        raise HTTPException(status_code=404, detail="Ресторан не найден!")

    return restaurant


@restaurant.patch("/me/restuarants/{restaurant_id}", response_model=RestaurantResponse)
async def update_resuarant(
    user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_session)],
    restaurant_id: int,
    data: UpdateRestuarant,
):
    update_data = data.model_dump(exclude_unset=True)
    restaurant = await get_restaurant(user=user, db=db, restaurant_id=restaurant_id)

    for field, value in update_data.items():
        setattr(restaurant, field, value)

    await db.commit()
    await db.refresh(restaurant)
    return restaurant


@restaurant.get("/restaurants", response_model=list[RestaurantResponse])
async def get_all_public_restaurants(db: Annotated[AsyncSession, Depends(get_session)]):
    result = await db.execute(select(Restaurant).where(Restaurant.is_visible.is_(True)))
    restaurants = result.scalars().all()

    return restaurants


@restaurant.get("/restaurants/{slug}", response_model=RestaurantResponse)
async def get_public_restaurant(
    db: Annotated[AsyncSession, Depends(get_session)], slug: str
):

    result = await db.execute(
        select(Restaurant)
        .where(Restaurant.is_visible.is_(True), Restaurant.slug == slug)
        .options(selectinload(Restaurant.dishes))
    )
    restaurant = result.scalar_one_or_none()

    if restaurant is None:
        raise HTTPException(status_code=404, detail="Ресторан не найден!")
    return restaurant

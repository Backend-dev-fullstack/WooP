from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import contains_eager, selectinload

from app.database import get_session
from app.dish.model.dish import Dish, DishCategory, DishVariant
from app.dish.schemas.dish_schemas import (
    CategoryResponse,
    DishCreate,
    DishResponse,
    DishResponsePublic,
    DishUpdate,
)
from app.restaurant.model.restaurant_model import Restaurant
from app.user.depends.depends import (
    check_owner_restuarant,
    chek_dish_in_restaurant,
    get_current_user,
)
from app.user.models.user_model import User

dish = APIRouter(tags=["Dish"], prefix="/dishes")


@dish.post("/{restaurant_id}", response_model=DishResponse)
async def create_dish(
    db: Annotated[AsyncSession, Depends(get_session)],
    user: Annotated[User, Depends(get_current_user)],
    restaurat: Annotated[Restaurant, Depends(check_owner_restuarant)],
    data: DishCreate,
):

    new_dish = Dish(
        name=data.name,
        description=data.description,
        image_url=data.image_url,
        dish_category_id=data.dish_category_id,
        restaurant_id=restaurat.id,
    )
    try:
        variants = []
        for variant in data.dish_variants:
            new_variant = DishVariant(**variant.model_dump())
            variants.append(new_variant)

        new_dish.dish_variants = variants
        db.add(new_dish)
        await db.commit()

    except Exception:
        await db.rollback()
        raise

    return new_dish


@dish.get("/public", response_model=list[DishResponsePublic])
async def get_dishes(
    db: Annotated[AsyncSession, Depends(get_session)],
    limit: Annotated[int, Query(ge=1, le=50)] = 10,
    offset: Annotated[int, Query(ge=0)] = 0,
    restaurant_id: int | None = None,
):

    stmt = (
        select(Dish)
        .join(Dish.restaurant)
        .where(
            Restaurant.is_visible.is_(True),
            Dish.is_active.is_(True),
            Dish.dish_variants.any(DishVariant.is_available.is_(True)),
        )
        .options(
            contains_eager(Dish.restaurant),
            selectinload(Dish.dish_variants.and_(DishVariant.is_available.is_(True))),
        )
        .order_by(Dish.id)
        .limit(limit)
        .offset(offset)
    )
    if restaurant_id is not None:
        stmt = stmt.where(Dish.restaurant_id == restaurant_id)
    result = await db.execute(stmt)
    dishes = result.scalars().all()
    return dishes


@dish.get("/categories", response_model=list[CategoryResponse])
async def get_category(
    db: Annotated[AsyncSession, Depends(get_session)],
    limit: Annotated[int, Query(ge=1, le=50)] = 10,
    offset: Annotated[int, Query(ge=0)] = 0,
):

    stmt = select(DishCategory).order_by(DishCategory.id).limit(limit).offset(offset)
    result = await db.execute(stmt)
    categorys = result.scalars().all()

    return categorys


@dish.get("/public/dish/{id}", response_model=DishResponsePublic)
async def get_dish(db: Annotated[AsyncSession, Depends(get_session)], id: int):

    stmt = (
        select(Dish)
        .join(Dish.restaurant)
        .where(
            Dish.id == id,
            Restaurant.is_visible.is_(True),
            Dish.is_active.is_(True),
            Dish.dish_variants.any(DishVariant.is_available.is_(True)),
        )
        .options(
            contains_eager(Dish.restaurant),
            selectinload(Dish.dish_variants.and_(DishVariant.is_available.is_(True))),
        )
    )
    result = await db.execute(stmt)
    dishes = result.scalar_one_or_none()

    if dishes is None:
        raise HTTPException(status_code=404, detail="Блюдо не найдено")

    return dishes


@dish.patch("/restaurant/{restaurant_id}/dish/{dish_id}", response_model=DishResponse)
async def update_dish(
    data: DishUpdate,
    db: Annotated[AsyncSession, Depends(get_session)],
    dish: Annotated[Dish, Depends(chek_dish_in_restaurant)],
):
    udpdate_data = data.model_dump()

    for field, value in udpdate_data.items():
        setattr(dish, field, value)

    await db.commit()
    return dish


@dish.get("/me/dishes/restaurant{restaurant_id}", response_model=list[DishResponse])
async def get_me_dishes(
    db: Annotated[AsyncSession, Depends(get_session)],
    user: Annotated[User, Depends(get_current_user)],
    restautant: Annotated[Restaurant, Depends(check_owner_restuarant)],
    is_active: bool | None = None,
):

    if is_active:
        stmt = (
            select(Dish)
            .options(selectinload(Dish.dish_variants))
            .where(Restaurant.id == restautant.id, Dish.is_active.is_(True))
        )
        result = await db.execute(stmt)
        dishes = result.scalars().all()

        if not dishes:
            return []
        return dishes

    result = await db.execute(
        select(Dish)
        .options(selectinload(Dish.dish_variants))
        .where(Restaurant.id == restautant.id)
    )
    dishes = result.scalars().all()
    if not dishes:
        return []
    return dishes

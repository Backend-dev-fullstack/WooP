from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException

# from admin.routers.admin_routers import db_session
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_session
from app.dish.model.dish import DishCategory
from app.dish.schemas.dish_schemas import CategoryCreate, CategoryResponse

category = APIRouter(tags=["DishCategory"])


@category.post("/category", response_model=CategoryResponse)
async def create_category(
    db: Annotated[AsyncSession, Depends(get_session)], data: CategoryCreate
):

    result = await db.execute(
        select(DishCategory).where(DishCategory.name == data.name)
    )
    check_is_copy = result.scalar_one_or_none()

    if check_is_copy is not None:
        raise HTTPException(status_code=409, detail="Категория существует!")
    try:
        new_category = DishCategory(parent_id=int(data.parent_id), name=data.name)
        db.add(new_category)
        await db.commit()

    except Exception:
        raise

    return new_category

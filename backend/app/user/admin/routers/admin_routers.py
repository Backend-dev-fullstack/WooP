from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_session
from app.user.admin.routers.ctegory_routers import category
from app.user.admin.routers.restaurant_routers import restaurant_admin
from app.user.depends.depends import check_is_admin

db_session = Annotated[AsyncSession, Depends(get_session)]


admin = APIRouter(
    prefix="/admin", tags=["Admin"], dependencies=[Depends(check_is_admin)]
)
admin.include_router(category)
admin.include_router(restaurant_admin)

from typing import List

from app.database import Base
from app.restaurant.model.restaurant_model import Restaurant
from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column, relationship


class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    # name:Mapped[str]=mapped_column(String(100),nullable=False,unique=True)
    email: Mapped[str] = mapped_column(
        String(50), nullable=False, unique=True, index=True
    )
    hash_password: Mapped[str] = mapped_column(String(225), nullable=False)
    is_admin: Mapped[bool] = mapped_column(server_default="false")
    restaurants: Mapped[List["Restaurant"]] = relationship(back_populates="owner")

from datetime import datetime

from app.database import Base
from sqlalchemy import DateTime, ForeignKey, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship


class Restaurant(Base):
    __tablename__ = "restaurants"
    id: Mapped[int] = mapped_column(primary_key=True)
    restaurant_name: Mapped[str] = mapped_column(
        String(100), nullable=False, index=True
    )
    description: Mapped[str|None] = mapped_column(Text)
    phone_number: Mapped[str|None] = mapped_column(String(20))
    address: Mapped[str|None] = mapped_column(String(200))

    created_at: Mapped[datetime] = (
        mapped_column(DateTime(timezone=True), server_default=func.now())
    )

    owner_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)

    owner: Mapped["User"] = relationship(back_populates="restaurant")

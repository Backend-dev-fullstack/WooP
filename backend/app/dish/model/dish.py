from datetime import datetime
from enum import StrEnum

from sqlalchemy import CheckConstraint, DateTime, ForeignKey, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class DishUnits(StrEnum):
    ML = "ml"
    G = "g"
    CM = "cm"
    PCS = "шт"


class Dish(Base):
    __tablename__ = "dishes"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50))
    description: Mapped[str | None] = mapped_column(String(1000))
    image_url: Mapped[str | None] = mapped_column(String(500))
    is_active: Mapped[bool] = mapped_column(server_default="false")
    restaurant_id: Mapped[int] = mapped_column(ForeignKey("restaurants.id"))
    dish_category_id: Mapped[int] = mapped_column(ForeignKey("dish_categories.id"))
    ingredients: Mapped[str | None] = mapped_column(Text)
    allergens: Mapped[str | None] = mapped_column(Text)
    restaurant: Mapped["Restaurant"] = relationship(back_populates="dishes")
    dish_variants: Mapped[list["DishVariant"]] = relationship(back_populates="dish")
    category: Mapped["DishCategory"] = relationship(back_populates="dishes")


class DishVariant(Base):
    __tablename__ = "dish_variants"
    id: Mapped[int] = mapped_column(primary_key=True)
    label: Mapped[str | None] = mapped_column(String(30))
    value: Mapped[int] = mapped_column(nullable=False)
    unit: Mapped[str] = mapped_column(String(10))
    price: Mapped[int] = mapped_column(nullable=False)
    is_available: Mapped[bool] = mapped_column(server_default="true")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    dish_id: Mapped[int] = mapped_column(ForeignKey("dishes.id"))
    dish: Mapped[Dish] = relationship(back_populates="dish_variants")

    __table_args__ = (
        CheckConstraint("price > 0", name="check_price_positive"),
        CheckConstraint("value > 0", name="check_value_positive"),
        CheckConstraint("unit IN ('ml', 'g', 'cm', 'шт')", name="check_unit_valid"),
    )


class DishCategory(Base):
    __tablename__ = "dish_categories"
    id: Mapped[int] = mapped_column(primary_key=True)
    parent_id: Mapped[int | None] = mapped_column(ForeignKey("dish_categories.id"))
    name: Mapped[str] = mapped_column()
    dishes: Mapped[list["Dish"]] = relationship(back_populates="category")

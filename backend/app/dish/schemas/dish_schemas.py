from datetime import datetime
from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, StringConstraints

from app.restaurant.shemas.restaurant_shema import RestaurantShortREsponse


class DishVariantCreate(BaseModel):
    label: str | None = None
    value: int = Field(ge=0, lt=10000)
    unit: Literal["ml", "g", "cm", "шт"]
    price: Annotated[int, Field(ge=100, lt=10000000)]


class DishVariantResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    label: str | None = None
    value: int
    unit: str
    price: int
    is_available: bool
    created_at: datetime


class DishCreate(BaseModel):
    name: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=3, max_length=50)
    ]
    description: str | None = Field(default=None, max_length=1000)
    image_url: str
    dish_category_id: int = Field(gt=0)
    dish_variants: list[DishVariantCreate] = Field(min_length=1)


class DishResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    description: str | None = None
    image_url: str | None = None
    is_active: bool
    allergens: str | None
    ingredients: str | None
    restaurant_id: int
    dish_category_id: int
    dish_variants: list[DishVariantResponse]


class CategoryCreate(BaseModel):
    name: str = Field(min_length=3, max_length=50)
    parent_id: int | None = None


class CategoryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    parent_id: int | None = Field(default=None, gt=0)
    name: str


class DishResponsePublic(DishResponse):
    restaurant: RestaurantShortREsponse


class DishUpdate(BaseModel):
    allergens: str | None = None
    ingredients: str | None = None

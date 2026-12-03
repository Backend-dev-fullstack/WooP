from datetime import datetime
from typing import Annotated

from pydantic import BaseModel, BeforeValidator, ConfigDict, Field, StringConstraints


def clean_name(v: str):
    if isinstance(v, str):
        return " ".join(v.split())
    return v


class RestaurantCreate(BaseModel):
    name: Annotated[
        str, BeforeValidator(clean_name), Field(min_length=3, max_length=100)
    ]
    city: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=3, max_length=100)
    ]
    street: Annotated[
        str, BeforeValidator(clean_name), Field(min_length=3, max_length=100)
    ]
    house_number: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=10)
    ]
    description: str | None = None
    phone_number: str | None = None


class UpdateRestuarant(BaseModel):
    name: (
        Annotated[str, BeforeValidator(clean_name), Field(min_length=3, max_length=100)]
        | None
    ) = None
    logo_url: str | None = None
    image_url: str | None = None

    description: str | None = None
    phone_number: str | None = None


class RestaurantResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    address: str
    slug: str
    description: str | None
    phone_number: str | None
    image_url: str | None
    created_at: datetime
    image_url: str | None
    is_visible: bool


class RestaurantShortREsponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    slug: str

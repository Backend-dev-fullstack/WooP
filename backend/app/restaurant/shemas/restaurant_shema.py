from datetime import ConfigDict, datetime

from pydantic import BaseModel


class RestaurantCreate(BaseModel):
    restaurant_name: str
    description: str | None = None
    phone_number: str | None = None
    address: str | None = None


class RestaurantResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    restaurant_name: str
    description: str
    phone_number: str
    address: str
    created_at: datetime

from app.dish.schemas.dish_schemas import DishResponsePublic
from app.restaurant.shemas.restaurant_shema import RestaurantResponse


class RestaurantPublicDataResponse(RestaurantResponse):
    lat: float | None
    lon: float | None
    dishes: list[DishResponsePublic] = []

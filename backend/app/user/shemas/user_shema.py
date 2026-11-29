from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

from app.security.jwt_services import TokenResponse


class CheckEmail(BaseModel):
    email: EmailStr

    @field_validator("email", mode="before")
    @classmethod
    def valid_email(cls, value):
        if isinstance(value, str):
            return value.strip().lower()
        return value


class UserCreate(CheckEmail):
    password: str = Field(min_length=8, max_length=100)

class UserLogin(CheckEmail):
    password: str = Field(min_length=8, max_length=100)

class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    email: EmailStr
    is_admin:bool


class AuthResponse(BaseModel):
    user: UserResponse
    tokens: TokenResponse

from datetime import UTC, datetime, timedelta
from enum import Enum
from uuid import uuid4

import jwt
from config import settings
from pydantic import BaseModel


class TokenType(str, Enum):
    ACCESS = "access"
    REFRESH = "refresh"


class BasePayload(BaseModel):
    sub: str
    exp: int
    type: TokenType


class AccessPayload(BasePayload):
    pass


class RefreshPayload(BasePayload):
    jti: str


class TokenResponse(BaseModel):
    access_token: str


class InvalidToken(Exception):
    pass


# class TokenExpired(Exception):
#     raise HTTPException(status_code=401, detail="Token has expired")


MODElS = {TokenType.REFRESH: RefreshPayload, TokenType.ACCESS: AccessPayload}


def create_access_token(sub: str) -> str:
    now = datetime.now(UTC)
    payload = {
        "sub": str(sub),
        "type": TokenType.ACCESS,
        "exp": now + timedelta(minutes=30),
    }
    access_token = jwt.encode(
        payload=payload, key=settings.SECRET_KEY, algorithm=settings.ALGORITHM
    )
    return access_token


def create_refresh_token(sub: str) -> str:
    now = datetime.now(UTC)
    jti = str(uuid4())
    payload = {
        "sub": str(sub),
        "type": TokenType.REFRESH,
        "exp": now + timedelta(days=7),
        "jti": jti,
    }

    refresh_token = jwt.encode(
        payload=payload, key=settings.SECRET_KEY, algorithm=settings.ALGORITHM
    )
    return refresh_token


def get_data_token(token: str, expected_type: TokenType):

    try:
        data = jwt.decode(
            token,
            key=settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM],
            options={"require": ["sub", "exp"]},
        )

        payload = MODElS[expected_type](**data)

    except (jwt.PyJWTError, ValueError) as e:
        raise InvalidToken from e
    except jwt.ExpiredSignatureError as e:
        raise InvalidToken from e

    if payload.type != expected_type:
        raise InvalidToken

    return payload


def issue_tokens(user_id: int) -> tuple[str, str]:
    sub = str(user_id)
    return create_access_token(sub), create_refresh_token(sub)

import asyncio
from typing import Annotated

from fastapi import APIRouter, Cookie, Depends, HTTPException, Response, status
from services.base_crud import base_crud
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_session
from app.security.jwt_services import (
    TokenResponse,
    create_access_token,
    get_data_token,
    issue_tokens,
)
from app.security.password_services import hash_password, verify_password
from app.user.depends.depends import get_current_user
from app.user.models.user_model import User
from app.user.shemas.user_shema import AuthResponse, UserCreate, UserLogin, UserResponse

user = APIRouter(tags=["User"])
crud_services = base_crud[User, UserCreate](User)


def create_auth_response(user: User, response: Response) -> AuthResponse:
    access, refresh = issue_tokens(user.id)
    response.set_cookie(
        key="refresh",
        value=refresh,
        httponly=True,
        samesite="strict",
        secure=False,
        max_age=7 * 24 * 60 * 60,
    )

    auth_response = AuthResponse(
        user=user,
        tokens=TokenResponse(
            access_token=access,
        ),
    )
    return auth_response


@user.post("/user", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
async def create_user(
    data: UserCreate, response: Response, db: AsyncSession = Depends(get_session)
):

    request = select(User).where(User.email == data.email)
    response_db = await db.execute(request)
    user = response_db.scalar_one_or_none()

    if user is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Пользователь с таким логином или email уже существует.",
        )

    password_hash = await asyncio.to_thread(hash_password, data.password)
    new_user = User(email=data.email, hash_password=password_hash)

    db.add(new_user)

    try:
        await db.commit()
        await db.refresh(new_user)

    except IntegrityError:
        await db.rollback()
        raise HTTPException(409)

    access, refresh = issue_tokens(new_user.id)
    response.set_cookie(
        key="refresh",
        value=refresh,
        httponly=True,
        samesite="strict",
        secure=False,
        max_age=7 * 24 * 60 * 60,
    )
    auth_response = AuthResponse(
        user=new_user,
        tokens=TokenResponse(
            access_token=access,
        ),
    )
    return auth_response


# return await crud_services.create_item(data=data,db=db)
@user.post("/login", response_model=AuthResponse, status_code=status.HTTP_200_OK)
async def login_user(
    data: UserLogin, response: Response, db: AsyncSession = Depends(get_session)
):
    stmt = select(User).where(User.email == data.email)
    respone_db = await db.execute(stmt)
    user = respone_db.scalar_one_or_none()

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Неверный email или пароль"
        )

    password = data.password
    isVerify = await asyncio.to_thread(verify_password, password, user.hash_password)

    if not isVerify:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Неверный email или пароль"
        )
    return create_auth_response(user, response)


@user.post("/refresh", response_model=TokenResponse, status_code=status.HTTP_200_OK)
async def refresh_token(
    token: Annotated[str | None, Cookie(alias="refresh")] = None,
    db: AsyncSession = Depends(get_session),
) -> TokenResponse:
    if token is None:
        raise HTTPException(status_code=401, detail="Refresh token missing")

    data = get_data_token(token, expected_type="refresh")
    user_id = int(data.sub)

    stmt = select(User).where(User.id == user_id)
    result = await db.execute(stmt)
    user = result.scalar_one_or_none()

    if user is None:
        raise HTTPException(status_code=401, detail="User not found")

    access = create_access_token(user.id)
    return TokenResponse(access_token=access)


@user.get("/me", response_model=UserResponse, status_code=status.HTTP_200_OK)
async def me(user: Annotated[User, Depends(get_current_user)]):
    return user

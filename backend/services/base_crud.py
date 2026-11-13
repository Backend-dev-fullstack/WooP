from typing import TypeVar, Generic,Type
from app.database import Base
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError
from sqlalchemy import select
from fastapi import HTTPException,status
model_type=TypeVar("model_type",bound=Base)
create_shema=TypeVar("create_shema",bound=BaseModel)



class base_crud(Generic[model_type,create_shema]):
    def __init__(self,model:Type[model_type]):
        self.model=model


    async def create_item(self,db:AsyncSession,data:create_shema)->model_type:
        
        object_in_data=data.model_dump()

        try:
            item=self.model(**object_in_data)
            db.add(item)
            await db.commit()
            await db.refresh(item)
            return item
        except IntegrityError as e :
            
            await db.rollback()
            
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                                detail="user is exist")

            





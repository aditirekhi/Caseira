from typing import Any, cast
from uuid import UUID

from sqlalchemy import select

from database.models import IngredientCategories
from schemas.base import FilterFields
from schemas.ingredient_category import (
    IngredientCategoryCreateClass,
    IngredientCategoryUpdateClass,
)
from services.base import BaseService


class IngredientCategoryService(BaseService[IngredientCategories]):
    def __init__(self, session):
        super().__init__(IngredientCategories, session)

    async def fetch_all_ingredient_categories(self):
        print(
            "-------------------------------- Entering IngredientCategoryService.fetch_all_ingredient_categories"
        )

        model = cast(Any, self.model)

        statement = select(model).order_by(model.ingredient_category_name)

        result = await self.session.execute(statement)

        rows = result.scalars().all()

        return rows

    async def fetch_category_by_id(self, category_id: UUID):
        result = self._get(category_id)

        return result

    async def fetch_category_by_name(self, category_name: str):
        filters = [
            FilterFields(
                field_name=self.model.ingredient_category_name, value=category_name
            )
        ]

        result = self._exists(filters)

        return result

    async def create_ingredient_category(self, payload: IngredientCategoryCreateClass):

        ingredient_category = self.model(
            ingredient_category_name=payload.ingredient_category_name,
            description=payload.description,
        )

        return self._create(ingredient_category)

    async def update_ingredient_category(self, payload: IngredientCategoryUpdateClass):

        ingredient_category = self.model(
            ingredient_category_name=payload.ingredient_category_name,
            description=payload.description,
        )

        return await self._update(ingredient_category)

    async def delete_ingredient_category(self, ingredient_category_id: UUID):
        check_exists = self._get(ingredient_category_id)

        if not check_exists:
            return

        return await self._delete(check_exists)

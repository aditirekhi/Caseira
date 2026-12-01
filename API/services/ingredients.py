from typing import Any, cast
from uuid import UUID

from sqlalchemy import select

from database.models import IngredientDetails
from schemas.ingredients import (
    IngredientClassCreate,
    IngredientClassUpdate,
    IngredientsClassRead,
)
from services.base import BaseService


class IngredientsService(BaseService[IngredientDetails]):
    def __init__(self, session):
        super().__init__(IngredientDetails, session)

    async def fetch_all_ingredients(self):
        print(
            "-------------------------------- Entering IngredientsService.fetch_all_ingredients"
        )

        model = cast(Any, self.model)
        statement = select(model).order_by(model.ingredient_name.asc())

        ingredients = await self.session.execute(statement)

        if ingredients is None:
            return []
        else:
            return ingredients.scalars().all()

    async def fetch_ingredient_by_name(self, ingredient_name: str):
        print(
            "-------------------------------- Entering IngredientsService.fetch_ingredient_by_name"
        )

        model = cast(Any, self.model)
        statement = select(model).where(model.ingredient_name == ingredient_name)

        ingredient = await self.session.execute(statement)

        return ingredient.scalars().one_or_none()

    async def fetch_ingredient_details_by_id(
        self, ingredient_id: UUID
    ) -> IngredientsClassRead | None:
        print(
            "-------------------------------- Entering IngredientsService.fetch_ingredient_details_by_id"
        )

        ingredient = await self._get(ingredient_id)

        if ingredient is None:
            return None
        else:
            return IngredientsClassRead(
                ingredient_id=ingredient.ingredient_id
                if ingredient.ingredient_id is not None
                else UUID(int=0),
                ingredient_name=ingredient.ingredient_name,
                ingredient_min_quantity=ingredient.ingredient_min_quantity,
                ingredient_quantity_metric=ingredient.ingredient_quantity_metric,
                price_per_unit=ingredient.price_per_unit,
                image_url=ingredient.image_url,
            )

    async def create_ingredient(self, payload: IngredientClassCreate, username: str):

        from services.ingredient_category import IngredientCategoryService

        ingredient_category_service = IngredientCategoryService(self.session)

        ingredient_category_id = ingredient_category_service.fetch_category_by_name(
            payload.ingredient_category
        )

        ingredient = self.model(
            ingredient_name=payload.ingredient_name,
            ingredient_min_quantity=payload.ingredient_min_quantity,
            ingredient_quantity_metric=payload.ingredient_quantity_metric,
            price_per_unit=payload.price_per_unit,
            image_url=payload.image_url,
            seasonal_month=payload.seasonal_month,
            ingredient_category_id=ingredient_category_id,
            created_by=username,
        )

        return await self._create(ingredient)

    async def update_ingredient(
        self, ingredient_id: UUID, payload: IngredientClassUpdate, username: str
    ):
        ingredient = await self._get(ingredient_id)

        if ingredient is None:
            return None
        else:
            ingredient.ingredient_name = (
                payload.ingredient_name or ingredient.ingredient_name
            )
            ingredient.ingredient_min_quantity = (
                payload.ingredient_min_quantity or ingredient.ingredient_min_quantity
            )
            ingredient.ingredient_quantity_metric = (
                payload.ingredient_quantity_metric
                or ingredient.ingredient_quantity_metric
            )
            ingredient.price_per_unit = (
                payload.price_per_unit or ingredient.price_per_unit
            )
            ingredient.image_url = payload.image_url or ingredient.image_url
            ingredient.seasonal_month = (
                payload.seasonal_month or ingredient.seasonal_month
            )
            ingredient.updated_by = username

            return await self._update(ingredient)

    async def delete_ingredient(self, ingredient_id: UUID):

        ingredient = await self._get(ingredient_id)

        if ingredient is None:
            return None
        else:
            return await self._delete(ingredient)

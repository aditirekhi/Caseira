from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from database.models import CartIngredientMapping
from schemas.base import FilterFields
from schemas.cart_ingredient_mapping import (
    CartIngredientMappingCreateClass,
    CartIngredientMappingDeleteClass,
    CartIngredientMappingReadClass,
    CartIngredientMappingUpdateClass,
)
from schemas.ingredients import IngredientsClassRead
from services.base import BaseService
from services.ingredients import IngredientsService


class CartIngredientMappingService(BaseService[CartIngredientMapping]):
    def __init__(self, session: AsyncSession, ingredient_service: IngredientsService):
        super().__init__(CartIngredientMapping, session)
        self.ingredient_service = ingredient_service

    async def get_cart_ingredient_mapping_by_cart_id(
        self, cart_id: UUID
    ) -> list[CartIngredientMappingReadClass]:

        result = await self._get(cart_id)

        if result is None:
            return []

        # ingredient_ids = [
        #     row.ingredient_id for row in result if row.ingredient_id is not None
        # ]

        mapped_rows: list[CartIngredientMappingReadClass] = []

        for row in result:
            ingredient_id = row.ingredient_id
            if (
                row.cart_ingredient_id is None
                or row.cart_id is None
                or ingredient_id is None
            ):
                continue

            ingredient_details = await self.ingredient_service.fetch_ingredient_by_id(
                ingredient_id
            )
            if ingredient_details is None:
                continue

            mapped_rows.append(
                CartIngredientMappingReadClass(
                    cart_ingredient_id=row.cart_ingredient_id,
                    cart_id=row.cart_id,
                    ingredient_id=ingredient_id,
                    quantity=row.quantity,
                    price=row.price,
                    ingredient_details=ingredient_details,
                    recipe_id=row.recipe_id,
                )
            )

        return mapped_rows

    async def get_cart_ingredient_mapping_by_cart_id_and_ingredient_id(
        self, cart_id: UUID, ingredient_id: UUID
    ) -> CartIngredientMapping | None:
        print(
            "-------------------------------- Entering CartIngredientMappingService.get_cart_ingredient_mapping_by_cart_id_and_ingredient_id"
        )

        filters = [
            FilterFields(filter_name=self.model.cart_id, value=cart_id),
            FilterFields(filter_name=self.model.ingredient_id, value=ingredient_id),
        ]

        mappings = await self._exists(filters)

        if not mappings:
            return

        return mappings

    async def create_cart_ingredient_mapping(
        self, payload: CartIngredientMappingCreateClass, username: str
    ) -> CartIngredientMappingReadClass | None:
        print(
            "-------------------------------- Entering CartIngredientMappingService.create_cart_ingredient_mapping"
        )

        # filters = [
        #     FilterFields(filter_name=self.model.cart_id, value=payload.cart_id),
        #     FilterFields(
        #         filter_name=self.model.ingredient_id, value=payload.ingredient_id
        #     ),
        # ]

        # mapping_result = await self._exists(filters)

        # if mapping_result:
        #     result = await self.update_cart_ingredient_mapping(
        #         CartIngredientMappingUpdateClass(
        #             cart_id=payload.cart_id,
        #             ingredient_id=payload.ingredient_id,
        #             quantity=payload.quantity,
        #             price=payload.price,
        #             recipe_id=payload.recipe_id,
        #         ),
        #         username,
        #     )

        #     return result

        new_mapping = CartIngredientMapping(
            cart_id=payload.cart_id,
            ingredient_id=payload.ingredient_id,
            quantity=payload.quantity,
            price=payload.price,
            recipe_id=payload.recipe_id,
            created_by=username,
        )

        result = await self._create(new_mapping)

        if result is None:
            return None
        else:
            ingredient_details = (
                await self.ingredient_service.fetch_ingredient_details_by_id(
                    result.ingredient_id or UUID(int=0)
                )
            )
            if ingredient_details is None:
                ingredient_details = IngredientsClassRead(
                    ingredient_id=result.ingredient_id or UUID(int=0),
                    ingredient_name="Unknown ingredient",
                    ingredient_min_quantity=0,
                    ingredient_quantity_metric="other",
                    price_per_unit=0,
                    image_url="",
                )

            return CartIngredientMappingReadClass(
                cart_ingredient_id=result.cart_ingredient_id or UUID(int=0),
                cart_id=result.cart_id or UUID(int=0),
                ingredient_id=result.ingredient_id or UUID(int=0),
                quantity=result.quantity,
                price=result.price,
                recipe_id=result.recipe_id,
                ingredient_details=ingredient_details,
            )

    async def update_cart_ingredient_mapping(
        self, payload: CartIngredientMappingUpdateClass, username: str
    ) -> CartIngredientMappingReadClass | None:
        print(
            "-------------------------------- Entering CartIngredientMappingService.update_cart_ingredient_mapping"
        )

        filters = [
            FilterFields(filter_name=self.model.cart_id, value=payload.cart_id),
            FilterFields(
                Filter_name=self.model.ingredient_id, value=payload.ingredient_id
            ),
        ]

        existing_mapping = await self._exists(filters)

        # if not existing_mapping:
        #     return await self.create_cart_ingredient_mapping(
        #         CartIngredientMappingCreateClass(
        #             cart_id=payload.cart_id or UUID(int=0),
        #             ingredient_id=payload.ingredient_id or UUID(int=0),
        #             quantity=payload.quantity or 0,
        #             price=payload.price or 0.0,
        #             recipe_id=payload.recipe_id,
        #         ),
        #         username=username,
        #     )

        # else:
        existing_mapping.quantity = payload.quantity
        existing_mapping.price = payload.price

        result = await self._update(existing_mapping)

        if result is None:
            return None
        else:
            ingredient_details = (
                await self.ingredient_service.fetch_ingredient_details_by_id(
                    result.ingredient_id or UUID(int=0)
                )
            )
            if ingredient_details is None:
                ingredient_details = IngredientsClassRead(
                    ingredient_id=result.ingredient_id or UUID(int=0),
                    ingredient_name="Unknown ingredient",
                    ingredient_min_quantity=0,
                    ingredient_quantity_metric="other",
                    price_per_unit=0,
                    image_url="",
                )

            return CartIngredientMappingReadClass(
                cart_ingredient_id=result.cart_ingredient_id or UUID(int=0),
                cart_id=result.cart_id or UUID(int=0),
                ingredient_id=result.ingredient_id or UUID(int=0),
                quantity=result.quantity,
                price=result.price,
                recipe_id=result.recipe_id,
                ingredient_details=ingredient_details,
            )

    async def delete_cart_ingredient_mapping_by_cart_id_and_ingredient_id(
        self, payload: CartIngredientMappingDeleteClass
    ):
        print(
            "-------------------------------- Entering CartIngredientMappingService.delete_cart_ingredient_mapping_by_cart_id_and_ingredient_id"
        )

        filters = [
            FilterFields(field_name=self.model.cart_id, value=payload.cart_id),
            FilterFields(
                filter_name=self.model.ingredient_id, value=payload.ingredient_id
            ),
        ]

        rows = await self._exists(filters)

        if not rows:
            return

        for row in rows:
            await self.session.delete(row)

        await self.session.flush()

        return rows

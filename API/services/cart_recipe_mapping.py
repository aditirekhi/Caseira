from uuid import UUID

from database.models import CartRecipeMapping
from schemas.base import FilterFields
from schemas.cart_recipe_mapping import CartRecipeMappingReadClass
from services.base import BaseService
from services.recipes import RecipesService


class CartRecipeMappingService(BaseService[CartRecipeMapping]):
    def __init__(self, session, recipe_service: RecipesService):
        super().__init__(CartRecipeMapping, session)
        self.recipe_service = recipe_service

    async def get_cart_recipe_mapping_by_cart_id(
        self, cart_id: UUID
    ) -> list[CartRecipeMappingReadClass]:

        result = await self._get(cart_id)

        if result is None:
            return []

        rows = list(result.scalars())
        if not rows:
            return []

        # recipe_ids = [row.recipe_id for row in rows if row.recipe_id is not None]
        # recipe_details_by_id = await self.recipe_service.fetch_recipe_details_by_ids(
        #     recipe_ids
        # )

        mapped_rows: list[CartRecipeMappingReadClass] = []
        for row in rows:
            recipe_id = row.recipe_id
            if row.cart_recipe_id is None or row.cart_id is None or recipe_id is None:
                continue

            recipe_details = self.recipe_service.fetch_recipe_details_by_id(recipe_id)
            if recipe_details is None:
                continue

            mapped_rows.append(
                CartRecipeMappingReadClass(
                    cart_recipe_id=row.cart_recipe_id,
                    cart_id=row.cart_id,
                    recipe_id=recipe_id,
                    quantity=row.quantity,
                    price=row.price,
                    recipe_details=recipe_details,
                )
            )

        return mapped_rows

    async def get_cart_recipe_mapping_by_cart_id_and_recipe_id(
        self, cart_id: UUID, recipe_id: UUID
    ):
        filters = [
            FilterFields(field_name=self.model.cart_id, value=cart_id),
            FilterFields(field_name=self.model.recipe_id, value=recipe_id),
        ]

        result = await self._exists(filters)

        if not result:
            return None
        return result.scalars().one_or_none()

    async def create_cart_recipe_mapping(
        self, cart_id: UUID, recipe_id: UUID, quantity: int, price: float
    ):

        new_mapping = CartRecipeMapping(
            cart_id=cart_id,
            recipe_id=recipe_id,
            quantity=quantity,
            price=price,
        )

        result = self._create(new_mapping)

        return result

    async def update_cart_recipe_mapping(
        self, cart_recipe_id: UUID, quantity: int, price: float
    ):

        existing_record = self._get(cart_recipe_id)

        updated_details = CartRecipeMapping(
            cart_recipe_id=existing_record.cart_recipe_id,
            cart_id=existing_record.cart_id,
            recipe_id=existing_record.recipe_id,
            quantity=quantity,
            price=price,
        )

        result = self._update(updated_details)

        return result

    async def delete_cart_recipe_mapping(self, cart_recipe_id: UUID):

        result = await self._get(cart_recipe_id)

        if result is not None:
            mapping = result.scalars().one_or_none()
            if mapping:
                await self.session.delete(mapping)
                await self.session.flush()
                return mapping
        return None

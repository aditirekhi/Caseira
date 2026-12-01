from uuid import UUID

from database.models import RecipeDirectionsDetails
from schemas.base import FilterFields
from schemas.recipe_directions import (
    RecipeDirectionsCreate,
    RecipeDirectionsRead,
    RecipeDirectionsUpdate,
)
from services.base import BaseService


class RecipeDirectionsService(BaseService[RecipeDirectionsDetails]):
    def __init__(self, session):
        super().__init__(RecipeDirectionsDetails, session)

    async def get_recipe_directions(
        self, recipe_id: UUID, recipe_item_id: UUID
    ) -> RecipeDirectionsRead | None:
        filters = [FilterFields(field_name=self.model.recipe_id, value=recipe_id)]

        recipe_directions = self._exists(filters)

        if not recipe_directions:
            return None

        return RecipeDirectionsRead(
            recipe_direction_id=recipe_directions.recipe_direction_id,
            recipe_directions=recipe_directions.recipe_direction,
            recipe_id=recipe_directions.recipe_id,
            recipe_item_id=recipe_directions.recipe_item_id,
        )

    async def create_recipe_directions(
        self, payload: RecipeDirectionsCreate, username: str
    ):
        recipe_directions = self.model(
            recipe_id=payload.recipe_id,
            recipe_item_id=payload.recipe_item_id,
            recipe_direction=payload.recipe_directions,
            created_by=username,
        )

        return self._create(recipe_directions)

    async def update_recipe_directions(
        self, recipe_direction_id: UUID, payload: RecipeDirectionsUpdate, username: str
    ):

        recipe_directions = await self._get(recipe_direction_id)

        if recipe_directions is None:
            return None
        else:
            recipe_directions.recipe_id = (
                payload.recipe_id or recipe_directions.recipe_id
            )
            recipe_directions.recipe_item_id = (
                payload.recipe_item_id or recipe_directions.recipe_item_id
            )
            recipe_directions.recipe_direction = (
                payload.recipe_directions or recipe_directions.recipe_direction
            )
            recipe_directions.updated_by = username
            return self._update(recipe_directions)

    async def delete_recipe_directions(self, recipe_direction_id: UUID):

        recipe_directions = self._get(recipe_direction_id)

        if recipe_directions is None:
            return None
        else:
            recipe_direction_deleted = self._delete(recipe_directions)

            return recipe_direction_deleted

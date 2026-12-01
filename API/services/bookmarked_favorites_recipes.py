from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from database.models import UserBookmarkedFavoritesRecipes
from schemas.base import FilterFields
from schemas.bookmarked_favorites_recipes import (
    BookmarkedFavoritesReadClass,
    BookmarkedFavoritesRecipeCreateClass,
    IsBookmarkedResponse,
    IsFavoritedResponse,
)
from schemas.recipes import RecipesClassCardRead
from services.base import BaseService


class BookmarkedFavoritesRecipesService(BaseService[UserBookmarkedFavoritesRecipes]):
    def __init__(self, session: AsyncSession):
        super().__init__(model=UserBookmarkedFavoritesRecipes, session=session)

    async def get_favorites_for_user(self, user_id: UUID) -> list[RecipesClassCardRead]:

        filters: list[FilterFields] = [
            FilterFields(field_name=self.model.user_id, value=user_id)
        ]

        favorites = self._exists(filters)

        if favorites is None:
            return []
        else:
            return [
                RecipesClassCardRead(
                    recipe_id=favorite.recipe_id,
                    recipe_name=favorite.recipe_name,
                    image_url=favorite.image_url,
                    kit_price=favorite.kit_price,
                    no_of_people_served=favorite.no_of_people_served,
                    vegetarian=favorite.vegetarian,
                    total_time=favorite.total_time,
                    recipe_description=favorite.recipe_description,
                    category_id=favorite.category_id,
                    region_id=favorite.region_id,
                    review_count=favorite.review_count,
                )
                for favorite in favorites
            ]

    async def is_recipe_favorited_by_user(
        self, user_id: UUID, recipe_id: UUID
    ) -> IsFavoritedResponse:

        filters: list[FilterFields] = [
            FilterFields(filter_name=self.model.user_id, value=user_id),
            FilterFields(filter_name=self.model.recipe_id, value=recipe_id),
            FilterFields(filter_name=self.model.favorites, value=True),
        ]

        favorite = self._exisits(filters)

        return IsFavoritedResponse(is_favorited=favorite is not None)

    async def add_favorite_for_user(
        self, payload: BookmarkedFavoritesRecipeCreateClass, username: str
    ) -> BookmarkedFavoritesReadClass | None:

        filters: list[FilterFields] = [
            FilterFields(field_name=self.model.user_id, value=payload.user_id),
            FilterFields(field_name=self.model.recipe_id, value=payload.recipe_id),
        ]

        existing_recipe = await self._exists(filters)

        if existing_recipe:
            existing_recipe.favorites = True
            result = await self._update(existing_recipe)
        else:
            new_favorite = self.model(
                user_id=payload.user_id,
                recipe_id=payload.recipe_id,
                bookmarked=False,
                favorites=True,
                created_by=username,
            )
            result = await self._create(new_favorite)

        if not result:
            return None

        return BookmarkedFavoritesReadClass(
            user_id=result.user_id or UUID(int=0),
            recipe_id=result.recipe_id or UUID(int=0),
            bookmarked=result.bookmarked or False,
            favorites=result.favorites or False,
        )

    async def remove_favorite_for_user(
        self, payload: BookmarkedFavoritesRecipeCreateClass
    ):

        filters = list[FilterFields] = [
            FilterFields(filter_name=self.model.user_id, value=payload.user_id),
            FilterFields(filter_name=self.model.recipe_id, value=payload.recipe_id),
            FilterFields(filter_name=self.model.favorites, value=True),
        ]

        favorite_to_remove = await self._exists(filters)

        if not favorite_to_remove:
            return None

        favorite_to_remove.favorites = False
        if favorite_to_remove.bookmarked is False:
            await self._delete(favorite_to_remove)
        else:
            await self._update(favorite_to_remove)

        return favorite_to_remove

    async def get_bookmarked_recipes_for__user(
        self, user_id: UUID
    ) -> list[RecipesClassCardRead]:

        filters: list[FilterFields] = [
            FilterFields(field_name=self.model.user_id, value=user_id)
        ]

        bookmarked_recipes = await self._exists(filters)

        if bookmarked_recipes is None:
            return []
        else:
            return [
                RecipesClassCardRead(
                    recipe_id=recipe.recipe_id,
                    recipe_name=recipe.recipe_name,
                    image_url=recipe.image_url,
                    kit_price=recipe.kit_price,
                    no_of_people_served=recipe.no_of_people_served,
                    vegetarian=recipe.vegetarian,
                    total_time=recipe.total_time,
                    recipe_description=recipe.recipe_description,
                    category_id=recipe.category_id,
                    region_id=recipe.region_id,
                    review_count=recipe.review_count,
                )
                for recipe in bookmarked_recipes
            ]

    async def is_recipe_bookmarked_by_user(
        self, user_id: UUID, recipe_id: UUID
    ) -> IsBookmarkedResponse:

        filters: list[FilterFields] = [
            FilterFields(field_name=self.model.user_id, value=user_id),
            FilterFields(field_name=self.model.recipe_id, value=recipe_id),
            FilterFields(field_name=self.model.bookmarked, value=True),
        ]

        bookmarked_recipe = await self._exists(filters)

        return IsBookmarkedResponse(is_bookmarked=bookmarked_recipe is not None)

    async def add_bookmarked_recipe_for_user(
        self, payload: BookmarkedFavoritesRecipeCreateClass, username: str
    ) -> BookmarkedFavoritesReadClass | None:

        filters: list[FilterFields] = [
            FilterFields(filter_name=self.model.user_id, value=payload.user_id),
            FilterFields(filter_name=self.model.recipe_id, value=payload.recipe_id),
        ]

        existing_recipe = self._exisits(filters)

        if existing_recipe:
            existing_recipe.bookmarked = True
            result = await self._update(existing_recipe)
        else:
            new_bookmarked_recipe = self.model(
                user_id=payload.user_id,
                recipe_id=payload.recipe_id,
                bookmarked=True,
                favorites=False,
                created_by=username,
            )
            result = await self._create(new_bookmarked_recipe)

        if not result:
            return None

        return BookmarkedFavoritesReadClass(
            user_id=result.user_id or UUID(int=0),
            recipe_id=result.recipe_id or UUID(int=0),
            bookmarked=result.bookmarked or False,
            favorites=result.favorites or False,
        )

    async def remove_bookmarked_recipe_for_user(
        self, payload: BookmarkedFavoritesRecipeCreateClass
    ):

        filters: list[FilterFields] = [
            FilterFields(filter_name=self.model.user_id, value=payload.user_id),
            FilterFields(filter_name=self.model.recipe_id, value=payload.recipe_id),
            FilterFields(filter_name=self.model.bookmarked, value=True),
        ]

        bookmarked_recipe_to_remove = await self._exists(filters)

        if not bookmarked_recipe_to_remove:
            return None

        bookmarked_recipe_to_remove.bookmarked = False
        if bookmarked_recipe_to_remove.favorites is False:
            await self._delete(bookmarked_recipe_to_remove)
        else:
            await self._update(bookmarked_recipe_to_remove)

        return bookmarked_recipe_to_remove

from uuid import UUID

from pydantic import BaseModel


class IngredientCategoryBaseClass(BaseModel):
    ingredient_category_name: str
    description: str | None


class IngredientCategoryReadClass(IngredientCategoryBaseClass):
    ingredient_category_id: UUID


class IngredientCategoryCreateClass(IngredientCategoryBaseClass):
    pass


class IngredientCategoryUpdateClass(BaseModel):
    ingredient_category_id: UUID
    ingredient_category_name: str | None
    description: str | None

from pydantic import BaseModel, Field


class GenerateDetailsRequest(BaseModel):
    prompt: str = Field(min_length=3, max_length=3000)


class GeneratedIngredient(BaseModel):
    ingredient_name: str
    quantity: str
    unit: str


class GeneratedRecipeDetails(BaseModel):
    category_name: str
    region_name: str
    recipe_direction: list[dict]
    recipe_items: list[str]
    nutrition_details: list[dict]
    time_to_cook: str
    ingredients: dict
    vegetarian: bool
    recipe_name: str
    image_url: str
    kit_price: float
    no_of_people_served: int
    recipe_description: str


class GeneratedIngredientDetails(BaseModel):
    ingredient_name: str
    description: str
    flavor_profile: str
    common_uses: list[str]
    storage_tips: list[str]
    substitutions: list[str]

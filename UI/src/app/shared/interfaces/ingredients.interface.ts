export interface IngredientCategoryDetailsInterface {
    ingredient_category_id: string;
    ingredient_category_name: string;
    icon: string;
}

export interface IntgredientsFilterInterface {
    page_number: number;
    page_size: number;
    order_by_field: string;
    order_by_direction: string;
    in_stock_availability: boolean;
    out_of_stock_availability: boolean;
    price_range: {
        min: number;
        max: number;
    };
    ingredient_category_id: string[];
}

export interface IngredientSeasonFilterInterface {
    season_id: string[];
    availability: boolean;
}

export interface IngredientSeasonsInterface {
    season_id: string;
    season_name: string;
    season_start_month: number;
    season_end_month: number;
}

export interface AllIngredientDetailsInterface {
    total_ingredients: number;
    ingredients: IngredientCardDetailsInterface[];
}

export interface IngredientCardDetailsInterface {
    ingredient_id: string;
    ingredient_name: string;
    price: number;
    quantity: string;
    review: number;
    no_of_reviews: number;
    liked: boolean;
    image_src: string;
}

export interface IngredientsDetailsInterface {
    recipe_id: string;
    recipe_item_id: string;
    ingredient_id: string;
    quantity: string;
    comment: string;
    recipe_ingredient_mapping_id: string;
    ingredient_name: string;
    price_per_unit: number;
    added_to_cart: boolean;
}

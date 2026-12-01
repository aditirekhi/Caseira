import { AuthenticationResponse } from '../shared/interfaces/authentication.interface';
import { CartDetails } from '../shared/interfaces/cart.interface';
import { AllCategoryDetailsInterface } from '../shared/interfaces/categories.interface';
import { FetchAllRegionsResponse } from '../shared/interfaces/regions.interface';
import {
    RecipeCardInterface,
    RecipeDetailsInterface
} from '../shared/interfaces/recipes.interface';
import {
    RecipeDetailReviewResponse,
    RecipeReviewResponse
} from '../shared/interfaces/recipe-review.interface';
import { SearchResult } from '../shared/interfaces/search.interface';
import {
    AllIngredientDetailsInterface,
    IngredientCardDetailsInterface,
    IngredientCategoryDetailsInterface,
    IngredientSeasonsInterface
} from '../shared/interfaces/ingredients.interface';

export const MOCK_USER_ID = 'mock-user-1';

export const MOCK_AUTHENTICATION_RESPONSE: AuthenticationResponse = {
    access_token: 'mock-access-token',
    token_type: 'Bearer'
};

export const MOCK_CATEGORIES: AllCategoryDetailsInterface[] = [
    {
        category_name: 'North Indian',
        category_description: 'Comforting favorites from northern India.',
        image_url: '/assets/recipes/aloo-paratha.png',
        category_id: 'category-north-indian',
        recipes_count: 2
    },
    {
        category_name: 'Italian',
        category_description: 'Simple, bright dishes inspired by Italy.',
        image_url: '/assets/recipes/bruschetta.png',
        category_id: 'category-italian',
        recipes_count: 1
    }
];

export const MOCK_REGIONS: FetchAllRegionsResponse[] = [
    {
        region_id: 'region-punjab',
        region_name: 'Punjab',
        region_description: 'Bold, hearty flavors from Punjab.',
        image_url: 'regions/north-india.png',
        recipes_count: 2
    },
    {
        region_id: 'region-italy',
        region_name: 'Italy',
        region_description: 'Classic regional dishes from Italy.',
        image_url: 'regions/italian.png',
        recipes_count: 1
    }
];

export const MOCK_RECIPE_DETAILS: Record<string, RecipeDetailsInterface> = {
    'mock-recipe-aloo-paratha': {
        recipe_name: 'Aloo Paratha',
        image_url: 'recipes/aloo-paratha.png',
        number_of_total_visits: 1240,
        kit_price: 12.5,
        no_of_people_served: 2,
        vegetarian: true,
        total_time: '40 mins',
        ratings: 4.7,
        recipe_description: 'Flaky whole-wheat flatbread filled with spiced potatoes.',
        recipe_id: 'mock-recipe-aloo-paratha',
        category_name: 'North Indian',
        region_name: 'Punjab',
        recipe_items: [
            {
                recipe_item_id: 'mock-item-aloo-paratha-1',
                item_name: 'Potato filling',
                item_description: 'Mashed potato seasoned with warming spices.'
            },
            {
                recipe_item_id: 'mock-item-aloo-paratha-2',
                item_name: 'Whole-wheat dough',
                item_description: 'Soft dough rolled thin for a flaky paratha.'
            },
            {
                recipe_item_id: 'mock-item-aloo-paratha-3',
                item_name: 'Cooking ghee',
                item_description: 'Ghee for pan-frying the parathas until golden.'
            }
        ],
        recipe_directions: {
            'Potato filling': [
                'Boil the potatoes until tender, then peel and mash them.',
                'Mix the mashed potatoes with cumin and the remaining spices.',
                'Taste the filling and set it aside to cool.'
            ],
            'Whole-wheat dough': [
                'Add water gradually to the whole-wheat flour.',
                'Knead until a soft, smooth dough forms.',
                'Cover and rest the dough before shaping.'
            ],
            'Cooking ghee': [
                'Divide the rested dough and fill each piece with potato mixture.',
                'Roll each stuffed dough ball gently into a flat round.',
                'Cook on a hot pan with ghee until golden on both sides.'
            ]
        },
        nutrition_details: [
            { Calories: '320 kcal', Protein: '9 g', Carbohydrates: '48 g', Fat: '10 g' }
        ],
        ingredients: [
            {
                'Potato filling': [
                    {
                        recipe_id: 'mock-recipe-aloo-paratha',
                        recipe_item_id: 'mock-item-aloo-paratha-1',
                        ingredient_id: 'mock-ingredient-potato',
                        quantity: '2',
                        comment: 'medium',
                        recipe_ingredient_mapping_id: 'mock-mapping-potato',
                        ingredient_name: 'Potatoes',
                        price_per_unit: 1.5,
                        added_to_cart: false
                    },
                    {
                        recipe_id: 'mock-recipe-aloo-paratha',
                        recipe_item_id: 'mock-item-aloo-paratha-1',
                        ingredient_id: 'mock-ingredient-cumin',
                        quantity: '1 tsp',
                        comment: '',
                        recipe_ingredient_mapping_id: 'mock-mapping-cumin',
                        ingredient_name: 'Cumin',
                        price_per_unit: 0.5,
                        added_to_cart: false
                    }
                ]
            },
            {
                'Whole-wheat dough': [
                    {
                        recipe_id: 'mock-recipe-aloo-paratha',
                        recipe_item_id: 'mock-item-aloo-paratha-2',
                        ingredient_id: 'mock-ingredient-flour',
                        quantity: '2 cups',
                        comment: '',
                        recipe_ingredient_mapping_id: 'mock-mapping-flour',
                        ingredient_name: 'Whole-wheat flour',
                        price_per_unit: 2,
                        added_to_cart: false
                    }
                ]
            },
            {
                'Cooking ghee': [
                    {
                        recipe_id: 'mock-recipe-aloo-paratha',
                        recipe_item_id: 'mock-item-aloo-paratha-3',
                        ingredient_id: 'mock-ingredient-ghee',
                        quantity: '2 tbsp',
                        comment: '',
                        recipe_ingredient_mapping_id: 'mock-mapping-ghee',
                        ingredient_name: 'Ghee',
                        price_per_unit: 1.5,
                        added_to_cart: false
                    }
                ]
            }
        ],
        recipe_ingredient_in_cart: [],
        prep_time: '20 mins',
        cook_time: '20 mins',
        difficulty_level: 'Easy',
        features: ['Vegetarian', 'Family favorite'],
        review_count: '2',
        plan_date: null,
        is_bookmarked: false,
        is_favorited: true
    },
    'mock-recipe-bruschetta': {
        recipe_name: 'Tomato Bruschetta',
        image_url: 'recipes/bruschetta.png',
        number_of_total_visits: 980,
        kit_price: 10,
        no_of_people_served: 2,
        vegetarian: true,
        total_time: '20 mins',
        ratings: 4.5,
        recipe_description: 'Toasted bread topped with ripe tomatoes, basil, and olive oil.',
        recipe_id: 'mock-recipe-bruschetta',
        category_name: 'Italian',
        region_name: 'Italy',
        recipe_items: [
            {
                recipe_item_id: 'mock-item-bruschetta-1',
                item_name: 'Tomato topping',
                item_description: 'Fresh tomatoes tossed with basil and olive oil.'
            },
            {
                recipe_item_id: 'mock-item-bruschetta-2',
                item_name: 'Crusty bread',
                item_description: 'Slices of bread toasted until crisp at the edges.'
            },
            {
                recipe_item_id: 'mock-item-bruschetta-3',
                item_name: 'Fresh basil garnish',
                item_description: 'Fresh basil leaves to finish the bruschetta.'
            }
        ],
        recipe_directions: {
            'Tomato topping': [
                'Dice the ripe tomatoes into small pieces.',
                'Season the tomatoes with salt and olive oil.',
                'Let the mixture rest briefly so the flavors combine.'
            ],
            'Crusty bread': [
                'Slice the crusty bread into even pieces.',
                'Toast the slices until crisp and lightly golden.',
                'Arrange the toasted bread on a serving plate.'
            ],
            'Fresh basil garnish': [
                'Pick fresh basil leaves and rinse them gently.',
                'Pat the leaves dry and tear or slice them.',
                'Top each bruschetta slice with basil and serve.'
            ]
        },
        nutrition_details: [
            { Calories: '210 kcal', Protein: '6 g', Carbohydrates: '31 g', Fat: '7 g' }
        ],
        ingredients: [
            {
                'Tomato topping': [
                    {
                        recipe_id: 'mock-recipe-bruschetta',
                        recipe_item_id: 'mock-item-bruschetta-1',
                        ingredient_id: 'mock-ingredient-tomato',
                        quantity: '3',
                        comment: 'ripe',
                        recipe_ingredient_mapping_id: 'mock-mapping-tomato',
                        ingredient_name: 'Tomatoes',
                        price_per_unit: 2,
                        added_to_cart: false
                    },
                    {
                        recipe_id: 'mock-recipe-bruschetta',
                        recipe_item_id: 'mock-item-bruschetta-1',
                        ingredient_id: 'mock-ingredient-bruschetta-olive-oil',
                        quantity: '1 tbsp',
                        comment: '',
                        recipe_ingredient_mapping_id: 'mock-mapping-bruschetta-olive-oil',
                        ingredient_name: 'Olive oil',
                        price_per_unit: 1,
                        added_to_cart: false
                    }
                ]
            },
            {
                'Crusty bread': [
                    {
                        recipe_id: 'mock-recipe-bruschetta',
                        recipe_item_id: 'mock-item-bruschetta-2',
                        ingredient_id: 'mock-ingredient-bread',
                        quantity: '4 slices',
                        comment: '',
                        recipe_ingredient_mapping_id: 'mock-mapping-bread',
                        ingredient_name: 'Crusty bread',
                        price_per_unit: 2,
                        added_to_cart: false
                    }
                ]
            },
            {
                'Fresh basil garnish': [
                    {
                        recipe_id: 'mock-recipe-bruschetta',
                        recipe_item_id: 'mock-item-bruschetta-3',
                        ingredient_id: 'mock-ingredient-basil-garnish',
                        quantity: '4 leaves',
                        comment: 'fresh',
                        recipe_ingredient_mapping_id: 'mock-mapping-basil-garnish',
                        ingredient_name: 'Fresh basil leaves',
                        price_per_unit: 0.5,
                        added_to_cart: false
                    }
                ]
            }
        ],
        recipe_ingredient_in_cart: [],
        prep_time: '10 mins',
        cook_time: '10 mins',
        difficulty_level: 'Easy',
        features: ['Vegetarian', 'Quick meal'],
        review_count: '1',
        plan_date: null,
        is_bookmarked: false,
        is_favorited: false
    },
    'mock-recipe-chole-bhature': {
        recipe_name: 'Chole Bhature',
        image_url: 'recipes/chole-bhature.png',
        number_of_total_visits: 1560,
        kit_price: 14,
        no_of_people_served: 2,
        vegetarian: true,
        total_time: '55 mins',
        ratings: 4.8,
        recipe_description: 'Spiced chickpea curry served with fluffy fried bread.',
        recipe_id: 'mock-recipe-chole-bhature',
        category_name: 'North Indian',
        region_name: 'Punjab',
        recipe_items: [
            {
                recipe_item_id: 'mock-item-chole-bhature-1',
                item_name: 'Chole',
                item_description: 'Chickpeas simmered in a fragrant tomato masala.'
            },
            {
                recipe_item_id: 'mock-item-chole-bhature-2',
                item_name: 'Bhature',
                item_description: 'Soft dough fried until puffed and golden.'
            },
            {
                recipe_item_id: 'mock-item-chole-bhature-3',
                item_name: 'Tomato masala',
                item_description: 'Aromatic tomato masala for simmering the chickpeas.'
            }
        ],
        recipe_directions: {
            'Chole': [
                'Rinse the cooked chickpeas and set them aside.',
                'Add chickpeas to the prepared tomato masala.',
                'Simmer until tender and coated with the spices.'
            ],
            'Bhature': [
                'Mix the flour with water and knead into a soft dough.',
                'Rest the dough, then divide and roll it into rounds.',
                'Fry each round until puffed and golden.'
            ],
            'Tomato masala': [
                'Chop the tomatoes and prepare the chole spice mix.',
                'Cook the tomatoes with the spice mix until soft and aromatic.',
                'Stir the masala into the chickpeas and simmer to finish the chole.'
            ]
        },
        nutrition_details: [
            { Calories: '440 kcal', Protein: '14 g', Carbohydrates: '66 g', Fat: '13 g' }
        ],
        ingredients: [
            {
                Chole: [
                    {
                        recipe_id: 'mock-recipe-chole-bhature',
                        recipe_item_id: 'mock-item-chole-bhature-1',
                        ingredient_id: 'mock-ingredient-chickpeas',
                        quantity: '1 cup',
                        comment: 'cooked',
                        recipe_ingredient_mapping_id: 'mock-mapping-chickpeas',
                        ingredient_name: 'Chickpeas',
                        price_per_unit: 2.5,
                        added_to_cart: false
                    }
                ]
            },
            {
                Bhature: [
                    {
                        recipe_id: 'mock-recipe-chole-bhature',
                        recipe_item_id: 'mock-item-chole-bhature-2',
                        ingredient_id: 'mock-ingredient-flour-bhature',
                        quantity: '1 cup',
                        comment: '',
                        recipe_ingredient_mapping_id: 'mock-mapping-flour-bhature',
                        ingredient_name: 'All-purpose flour',
                        price_per_unit: 1.5,
                        added_to_cart: false
                    },
                    {
                        recipe_id: 'mock-recipe-chole-bhature',
                        recipe_item_id: 'mock-item-chole-bhature-2',
                        ingredient_id: 'mock-ingredient-oil',
                        quantity: '2 cups',
                        comment: 'for frying',
                        recipe_ingredient_mapping_id: 'mock-mapping-oil',
                        ingredient_name: 'Cooking oil',
                        price_per_unit: 2,
                        added_to_cart: false
                    }
                ]
            },
            {
                'Tomato masala': [
                    {
                        recipe_id: 'mock-recipe-chole-bhature',
                        recipe_item_id: 'mock-item-chole-bhature-3',
                        ingredient_id: 'mock-ingredient-tomato-masala',
                        quantity: '2',
                        comment: 'chopped',
                        recipe_ingredient_mapping_id: 'mock-mapping-tomato-masala',
                        ingredient_name: 'Tomatoes',
                        price_per_unit: 1.5,
                        added_to_cart: false
                    },
                    {
                        recipe_id: 'mock-recipe-chole-bhature',
                        recipe_item_id: 'mock-item-chole-bhature-3',
                        ingredient_id: 'mock-ingredient-spice-mix',
                        quantity: '1 tbsp',
                        comment: '',
                        recipe_ingredient_mapping_id: 'mock-mapping-spice-mix',
                        ingredient_name: 'Chole spice mix',
                        price_per_unit: 1,
                        added_to_cart: false
                    }
                ]
            }
        ],
        recipe_ingredient_in_cart: [],
        prep_time: '25 mins',
        cook_time: '30 mins',
        difficulty_level: 'Medium',
        features: ['Vegetarian', 'Traditional'],
        review_count: '0',
        plan_date: null,
        is_bookmarked: false,
        is_favorited: false
    }
};

export const MOCK_RECIPE_CARDS: RecipeCardInterface[] = Object.values(MOCK_RECIPE_DETAILS)
    .map((recipe) => ({
        recipe_name: recipe.recipe_name,
        image_url: recipe.image_url,
        number_of_total_visits: recipe.number_of_total_visits,
        kit_price: recipe.kit_price,
        no_of_people_served: recipe.no_of_people_served,
        vegetarian: recipe.vegetarian,
        total_time: recipe.total_time,
        ratings: recipe.ratings,
        recipe_description: recipe.recipe_description,
        recipe_id: recipe.recipe_id,
        category_id: recipe.category_name === 'Italian' ? 'category-italian' : 'category-north-indian',
        region_id: recipe.region_name === 'Italy' ? 'region-italy' : 'region-punjab',
        ingredients_count: recipe.ingredients.reduce((count, group) => count + Object.values(group).flat().length, 0),
        review_count: recipe.review_count
    }));

export const MOCK_REVIEWS: RecipeReviewResponse[] = [
    {
        recipe_review_id: 'mock-review-aloo-1',
        ratings: 5,
        comment: 'The parathas were crisp and full of flavor.',
        user_id: MOCK_USER_ID,
        recipe_id: 'mock-recipe-aloo-paratha',
        username: 'Aditi',
        created_at: '2026-09-12T10:00:00.000Z',
        helpful_review_count: 3,
        helpful_review_given_by_user: false
    },
    {
        recipe_review_id: 'mock-review-aloo-2',
        ratings: 4,
        comment: 'Easy to follow and perfect for a weekend breakfast.',
        user_id: 'mock-user-2',
        recipe_id: 'mock-recipe-aloo-paratha',
        username: 'Mira',
        created_at: '2026-09-19T10:00:00.000Z',
        helpful_review_count: 1,
        helpful_review_given_by_user: false
    },
    {
        recipe_review_id: 'mock-review-bruschetta-1',
        ratings: 5,
        comment: 'Fresh, quick, and delicious.',
        user_id: 'mock-user-3',
        recipe_id: 'mock-recipe-bruschetta',
        username: 'Sam',
        created_at: '2026-09-25T10:00:00.000Z',
        helpful_review_count: 2,
        helpful_review_given_by_user: false
    }
];

export const MOCK_RECIPE_REVIEW_DETAILS: Record<string, RecipeDetailReviewResponse> = {
    'mock-recipe-aloo-paratha': {
        total_review_count: 2,
        review_count_5: 1,
        review_count_4: 1,
        review_count_3: 0,
        review_count_2: 0,
        review_count_1: 0,
        avg_rating: 4.5,
        review_details: MOCK_REVIEWS.filter((review) => review.recipe_id === 'mock-recipe-aloo-paratha')
    },
    'mock-recipe-bruschetta': {
        total_review_count: 1,
        review_count_5: 1,
        review_count_4: 0,
        review_count_3: 0,
        review_count_2: 0,
        review_count_1: 0,
        avg_rating: 5,
        review_details: MOCK_REVIEWS.filter((review) => review.recipe_id === 'mock-recipe-bruschetta')
    },
    'mock-recipe-chole-bhature': {
        total_review_count: 0,
        review_count_5: 0,
        review_count_4: 0,
        review_count_3: 0,
        review_count_2: 0,
        review_count_1: 0,
        avg_rating: 0,
        review_details: []
    }
};

export const MOCK_SEARCH_RESULTS: SearchResult[] = [
    {
        recipe_id: 'mock-recipe-aloo-paratha',
        recipe_name: 'Aloo Paratha',
        ingredient_list: [
            { ingredient_id: 'mock-ingredient-potato', ingredient_name: 'Potatoes' }
        ]
    },
    {
        recipe_id: 'mock-recipe-bruschetta',
        recipe_name: 'Tomato Bruschetta',
        ingredient_list: [
            { ingredient_id: 'mock-ingredient-tomato', ingredient_name: 'Tomatoes' }
        ]
    },
    {
        recipe_id: 'mock-recipe-chole-bhature',
        recipe_name: 'Chole Bhature',
        ingredient_list: [
            { ingredient_id: 'mock-ingredient-chickpeas', ingredient_name: 'Chickpeas' }
        ]
    }
];

export const MOCK_CART_DETAILS: CartDetails = {
    total_amount: 14.5,
    cart_id: 'mock-cart-1',
    recipe_in_cart: [
        {
            cart_recipe_id: 'mock-cart-recipe-aloo-paratha',
            recipe_details: {
                recipe_id: 'mock-recipe-aloo-paratha',
                recipe_name: 'Aloo Paratha',
                image_url: '/assets/recipes/aloo-paratha.png',
                kit_price: 12.5,
                vegetarian: true,
                category_id: 'category-north-indian',
                region_id: 'region-punjab'
            },
            cart_id: 'mock-cart-1',
            recipe_id: 'mock-recipe-aloo-paratha',
            quantity: 1,
            price: 12.5
        }
    ],
    ingredients_in_cart: [
        {
            cart_ingredient_id: 'mock-cart-ingredient-tomato',
            ingredient_details: {
                ingredient_id: 'mock-ingredient-olive-oil',
                ingredient_name: 'Extra-virgin olive oil',
                ingredient_min_quantity: 1,
                ingredient_quantity_metric: 'piece',
                price_per_unit: 2,
                image_url: '/assets/ingredients/extra-virgin-olive-oil.png'
            },
            cart_id: 'mock-cart-1',
            ingredient_id: 'mock-ingredient-olive-oil',
            quantity: 1,
            price: 2,
            recipe_id: '',
            recipe_name: ''
        }
    ]
};


export const MOCK_INGREDIENT_CATEGORIES: IngredientCategoryDetailsInterface[] = [
    {
        ingredient_category_id: '1',
        ingredient_category_name: 'Vegetables',
        icon: 'fa-solid fa-carrot'
    },
    {
        ingredient_category_id: '2',
        ingredient_category_name: 'Fruits',
        icon: 'fa-solid fa-apple-whole'
    },
    {
        ingredient_category_id: '3',
        ingredient_category_name: 'Herbs',
        icon: 'fa-solid fa-seedling'
    },
    {
        ingredient_category_id: '4',
        ingredient_category_name: 'Spices',
        icon: 'fa-solid fa-mortar-pestle'
    },
    {
        ingredient_category_id: '5',
        ingredient_category_name: 'Pulses',
        icon: 'fa-solid fa-circle-dot'
    },
    {
        ingredient_category_id: '6',
        ingredient_category_name: 'Dairy',
        icon: 'fa-solid fa-cheese'
    },
    {
        ingredient_category_id: '7',
        ingredient_category_name: 'Grains',
        icon: 'fa-solid fa-wheat-awn'
    },
    {
        ingredient_category_id: '8',
        ingredient_category_name: 'Oils & Ghee',
        icon: 'fa-solid fa-bottle-droplet'
    },
];

export const MOCK_INGREDIENT_SEASONS: IngredientSeasonsInterface[] = [
    {
        season_id: 'spring',
        season_name: 'Spring',
        season_start_month: 3,
        season_end_month: 5
    },
    {
        season_id: 'summer',
        season_name: 'Summer',
        season_start_month: 6,
        season_end_month: 8
    },
    {
        season_id: 'autumn',
        season_name: 'Autumn',
        season_start_month: 9,
        season_end_month: 11
    },
    {
        season_id: 'winter',
        season_name: 'Winter',
        season_start_month: 12,
        season_end_month: 2
    }
];

export const MOCK_SEASONAL_INGREDIENT_DETAILS: IngredientCardDetailsInterface[] = [
    {
        ingredient_id: '1',
        ingredient_name: 'Extra-virgin olive oil',
        price: 8.5,
        quantity: '500 ml',
        review: 4.8,
        no_of_reviews: 124,
        liked: true,
        image_src: 'ingredients/extra_virgin_olive_oil.png'
    },
    {
        ingredient_id: '2',
        ingredient_name: 'Heirloom tomatoes',
        price: 4.25,
        quantity: '500 g',
        review: 4.7,
        no_of_reviews: 86,
        liked: false,
        image_src: 'ingredients/heirloom_tomatoes.png'
    },
    {
        ingredient_id: '3',
        ingredient_name: 'Fresh basil',
        price: 2.75,
        quantity: '1 bunch',
        review: 4.9,
        no_of_reviews: 63,
        liked: true,
        image_src: 'ingredients/fresh_basil.png'
    },
    {
        ingredient_id: '4',
        ingredient_name: 'Baby spinach',
        price: 3.5,
        quantity: '200 g',
        review: 4.6,
        no_of_reviews: 52,
        liked: false,
        image_src: 'ingredients/baby_spinach.png'
    }
];

export const MOCK_INGREDIENT_DETAILS: AllIngredientDetailsInterface = {
    total_ingredients: 6,
    ingredients: [
        {
            ingredient_id: '5',
            ingredient_name: 'Red onions',
            price: 2.25,
            quantity: '1 kg',
            review: 4.5,
            no_of_reviews: 98,
            liked: false,
            image_src: 'ingredients/red-onions.png'
        },
        {
            ingredient_id: '6',
            ingredient_name: 'Yukon Gold potatoes',
            price: 3.75,
            quantity: '1 kg',
            review: 4.8,
            no_of_reviews: 117,
            liked: true,
            image_src: 'ingredients/yukon_gold_potatoes.png'
        },
        {
            ingredient_id: '7',
            ingredient_name: 'Chickpeas',
            price: 2.5,
            quantity: '500 g',
            review: 4.7,
            no_of_reviews: 74,
            liked: false,
            image_src: 'ingredients/chickpeas.png'
        },
        {
            ingredient_id: '8',
            ingredient_name: 'Whole-wheat flour',
            price: 3.25,
            quantity: '1 kg',
            review: 4.6,
            no_of_reviews: 59,
            liked: false,
            image_src: 'ingredients/whole_wheat_flour.png'
        },
        {
            ingredient_id: '9',
            ingredient_name: 'Ground cumin',
            price: 2.0,
            quantity: '100 g',
            review: 4.8,
            no_of_reviews: 41,
            liked: true,
            image_src: 'ingredients/ground_cumin.png'
        },
        {
            ingredient_id: '10',
            ingredient_name: 'Ghee',
            price: 6.75,
            quantity: '250 g',
            review: 4.9,
            no_of_reviews: 88,
            liked: false,
            image_src: 'ingredients/ghee.png'
        }
    ]
};
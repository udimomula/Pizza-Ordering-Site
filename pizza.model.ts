export interface Ingredient {
    id: string;
    iname: string;
}

export interface Topping {
    id: string;
    tname: string;
    price: string;
}

export interface Pizza {
    _id: string;
    id: string;
    name: string;
    pizzatype: 'veg' | 'nonveg';
    price: number;
    image: string;
    description: string;
    quantity?: number;

    ingredients: Ingredient[];
    topping: Topping[];
}

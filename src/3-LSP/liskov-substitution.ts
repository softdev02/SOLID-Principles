// 3. Liskov Substitution Principle Example
import { Product } from '../interfaces';

// Base Product class
export abstract class BaseProduct implements Product {
    constructor(
        public id: string,
        public name: string,
        public price: number,
        public category: string
    ) {}

    abstract calculatePrice(): number;
}

// Derived classes that can be substituted for BaseProduct
export class RegularProduct extends BaseProduct {
    calculatePrice(): number {
        return this.price;
    }
}

export class DiscountedProduct extends BaseProduct {
    constructor(
        id: string,
        name: string,
        price: number,
        category: string,
        private discountPercentage: number
    ) {
        super(id, name, price, category);
    }

    calculatePrice(): number {
        return this.price * (1 - this.discountPercentage / 100);
    }
}

export class PremiumProduct extends BaseProduct {
    calculatePrice(): number {
        return this.price * 1.2; // 20% premium
    }
}

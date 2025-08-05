// Open/Closed Principle Example
// Classes should be open for extension but closed for modification

import type { Product } from '../interfaces';

export interface ProductSpecification {
    isSatisfied(product: Product): boolean;
}

export class ProductFilter {
    filter(products: Product[], spec: ProductSpecification): Product[] {
        return products.filter(product => spec.isSatisfied(product));
    }
}

export class PriceSpecification implements ProductSpecification {
    constructor(
        private minPrice: number,
        private maxPrice: number
    ) {}

    isSatisfied(product: Product): boolean {
        return product.price >= this.minPrice && product.price <= this.maxPrice;
    }
}

export class CategorySpecification implements ProductSpecification {
    constructor(private category: string) {}

    isSatisfied(product: Product): boolean {
        return product.category === this.category;
    }
}

export class AndSpecification implements ProductSpecification {
    constructor(private specs: ProductSpecification[]) {}

    isSatisfied(product: Product): boolean {
        return this.specs.every(spec => spec.isSatisfied(product));
    }
}

export class NameSpecification implements ProductSpecification {
    constructor(private searchText: string) {}

    isSatisfied(product: Product): boolean {
        return product.name.toLowerCase().includes(this.searchText.toLowerCase());
    }
}

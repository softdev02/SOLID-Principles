import { Product } from './interfaces';

// Specification Pattern (Open/Closed Principle)
interface ISpecification<T> {
    isSatisfied(item: T): boolean;
}

// Base Filter Interface (Interface Segregation Principle)
interface IFilter<T> {
    filter(items: T[], spec: ISpecification<T>): T[];
}

// Product Filter Implementation (Single Responsibility Principle)
export class ProductFilter implements IFilter<Product> {
    filter(items: Product[], spec: ISpecification<Product>): Product[] {
        return items.filter(item => spec.isSatisfied(item));
    }
}

// Specific Product Specifications (Single Responsibility Principle)
export class PriceRangeSpecification implements ISpecification<Product> {
    constructor(
        private minPrice: number,
        private maxPrice: number
    ) {}

    isSatisfied(item: Product): boolean {
        return item.price >= this.minPrice && item.price <= this.maxPrice;
    }
}

export class NameContainsSpecification implements ISpecification<Product> {
    constructor(private searchText: string) {}

    isSatisfied(item: Product): boolean {
        return item.name.toLowerCase().includes(this.searchText.toLowerCase());
    }
}

// Composite Specifications (Open/Closed Principle)
export class AndSpecification implements ISpecification<Product> {
    constructor(private specs: ISpecification<Product>[]) {}

    isSatisfied(item: Product): boolean {
        return this.specs.every(spec => spec.isSatisfied(item));
    }
}

export class OrSpecification implements ISpecification<Product> {
    constructor(private specs: ISpecification<Product>[]) {}

    isSatisfied(item: Product): boolean {
        return this.specs.some(spec => spec.isSatisfied(item));
    }
}

// Example usage:
/*
const products: Product[] = [
    { id: '1', name: 'Laptop', price: 1000 },
    { id: '2', name: 'Phone', price: 500 },
    { id: '3', name: 'Tablet', price: 300 }
];

const filter = new ProductFilter();

// Filter by price range
const priceSpec = new PriceRangeSpecification(0, 600);
const affordableProducts = filter.filter(products, priceSpec);

// Filter by name
const nameSpec = new NameContainsSpecification('phone');
const phoneProducts = filter.filter(products, nameSpec);

// Combine specifications
const combinedSpec = new AndSpecification([
    new PriceRangeSpecification(0, 1000),
    new NameContainsSpecification('laptop')
]);
const affordableLaptops = filter.filter(products, combinedSpec);
*/

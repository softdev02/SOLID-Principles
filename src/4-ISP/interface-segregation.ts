// 4. Interface Segregation Principle Example
import { Product } from '../interfaces';

// Separate interfaces for different behaviors
export interface IProductReader {
    getProduct(id: string): Product | null;
    getAllProducts(): Product[];
}

export interface IProductWriter {
    saveProduct(product: Product): void;
    updateProduct(product: Product): void;
    deleteProduct(id: string): void;
}

export interface IProductPricing {
    calculatePrice(product: Product): number;
}

export interface IProductValidator {
    validate(product: Product): boolean;
}

// Classes implement only the interfaces they need
export class ProductReader implements IProductReader {
    constructor(private products: Map<string, Product>) {}

    getProduct(id: string): Product | null {
        return this.products.get(id) || null;
    }

    getAllProducts(): Product[] {
        return Array.from(this.products.values());
    }
}

export class ProductWriter implements IProductWriter {
    constructor(private products: Map<string, Product>) {}

    saveProduct(product: Product): void {
        this.products.set(product.id, product);
    }

    updateProduct(product: Product): void {
        if (this.products.has(product.id)) {
            this.products.set(product.id, product);
        }
    }

    deleteProduct(id: string): void {
        this.products.delete(id);
    }
}

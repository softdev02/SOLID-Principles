// 1. Single Responsibility Principle Example
import { Product } from '../interfaces';

export class ProductValidator {
    validate(product: Product): boolean {
        return this.validateName(product) && 
               this.validatePrice(product) && 
               this.validateCategory(product);
    }

    private validateName(product: Product): boolean {
        return product.name.length > 0;
    }

    private validatePrice(product: Product): boolean {
        return product.price >= 0;
    }

    private validateCategory(product: Product): boolean {
        return product.category.length > 0;
    }
}

export class ProductLogger {
    log(message: string): void {
        console.log(`[${new Date().toISOString()}] ${message}`);
    }
}

export class ProductStorage {
    private products: Map<string, Product> = new Map();

    save(product: Product): void {
        this.products.set(product.id, product);
    }

    getById(id: string): Product | null {
        return this.products.get(id) || null;
    }

    getAll(): Product[] {
        return Array.from(this.products.values());
    }
}

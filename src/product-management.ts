import { Product, ProductFilter, PricingStrategy, ProductStorage } from './interfaces';

// Single Responsibility Principle - Each class has one responsibility
export class ProductManager implements ProductStorage {
    private products: Map<string, Product> = new Map();

    addProduct(product: Product): void {
        try {
            this.validateProduct(product);
            this.save(product);
            console.log(`Product added: ${product.name}`);
        } catch (error) {
            console.error(`Failed to add product: ${(error as Error).message}`);
            throw error;
        }
    }

    // Implementing ProductStorage interface
    save(product: Product): void {
        this.products.set(product.id, product);
    }

    getById(id: string): Product | null {
        return this.products.get(id) || null;
    }

    getAll(): Product[] {
        return Array.from(this.products.values());
    }

    private validateProduct(product: Product): void {
        if (!product?.id) {
            throw new Error('Product ID is required');
        }
        if (!product?.name) {
            throw new Error('Product name is required');
        }
        if (typeof product.price !== 'number' || product.price < 0) {
            throw new Error('Product price must be a non-negative number');
        }
        if (!product?.category) {
            throw new Error('Product category is required');
        }
    }
}

// Open/Closed Principle - New filters can be added without modifying existing code
export class PriceFilter implements ProductFilter {
    constructor(private maxPrice: number) {}

    apply(product: Product): boolean {
        return product.price <= this.maxPrice;
    }
}

export class CategoryFilter implements ProductFilter {
    constructor(private category: string) {}

    apply(product: Product): boolean {
        return product.category === this.category;
    }
}

// Liskov Substitution Principle - All pricing strategies are interchangeable
export class RegularPricing implements PricingStrategy {
    calculatePrice(price: number): number {
        return price;
    }
}

export class DiscountPricing implements PricingStrategy {
    constructor(private discountPercent: number) {
        if (discountPercent < 0 || discountPercent > 100) {
            throw new Error('Discount percentage must be between 0 and 100');
        }
    }

    calculatePrice(price: number): number {
        return price * (1 - this.discountPercent / 100);
    }
}

// Example usage showing all SOLID principles in action
async function main() {
    try {
        // Create product manager
        const productManager = new ProductManager();

        // Add sample products
        const products: Product[] = [
            { id: '1', name: 'Laptop', price: 1000, category: 'Electronics' },
            { id: '2', name: 'Phone', price: 500, category: 'Electronics' },
            { id: '3', name: 'Book', price: 20, category: 'Books' }
        ];

        // Add products with error handling
        for (const product of products) {
            try {
                productManager.addProduct(product);
            } catch (error) {
                console.error(`Failed to add product ${product.name}: ${(error as Error).message}`);
            }
        }

        // Create and apply filters
        const affordableFilter = new PriceFilter(600);
        const electronicsFilter = new CategoryFilter('Electronics');

        const allProducts = productManager.getAll();
        
        // Filter products
        console.log('\nAffordable Products (under $600):');
        const affordableProducts = allProducts.filter(p => affordableFilter.apply(p));
        if (affordableProducts.length === 0) {
            console.log('No affordable products found');
        } else {
            affordableProducts.forEach(p => console.log(`${p.name} - $${p.price.toFixed(2)}`));
        }

        // Apply different pricing strategies
        console.log('\nElectronics with Discount:');
        const discountPricing = new DiscountPricing(20); // 20% discount
        const electronicsProducts = allProducts.filter(p => electronicsFilter.apply(p));
        
        if (electronicsProducts.length === 0) {
            console.log('No electronics products found');
        } else {
            electronicsProducts.forEach(p => {
                const discountedPrice = discountPricing.calculatePrice(p.price);
                console.log(`${p.name} - Original: $${p.price.toFixed(2)}, With 20% discount: $${discountedPrice.toFixed(2)}`);
            });
        }
    } catch (error) {
        console.error('An error occurred:', (error as Error).message);
    }
}

// Run the example
main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
});

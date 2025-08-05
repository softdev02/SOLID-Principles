// Interface Segregation Principle Example
import { Product } from '../interfaces';

// Segregated interfaces for different product operations
interface ProductReader {
    getProduct(id: string): Product | null;
    getAllProducts(): Product[];
}

interface ProductWriter {
    addProduct(product: Product): void;
    updateProduct(id: string, product: Product): boolean;
    deleteProduct(id: string): boolean;
}

interface PriceCalculator {
    calculatePrice(product: Product): number;
}

interface InventoryChecker {
    checkAvailability(product: Product): boolean;
}

// Classes implement only the interfaces they need

// Read-only product viewer
class ProductViewer implements ProductReader {
    constructor(private products: Product[]) {}

    getProduct(id: string): Product | null {
        return this.products.find(p => p.id === id) || null;
    }

    getAllProducts(): Product[] {
        return [...this.products];
    }
}

// Product inventory manager
class InventoryManager implements ProductReader, ProductWriter, InventoryChecker {
    private products: Product[] = [];
    private inventory: Map<string, number> = new Map();

    getProduct(id: string): Product | null {
        return this.products.find(p => p.id === id) || null;
    }

    getAllProducts(): Product[] {
        return [...this.products];
    }

    addProduct(product: Product): void {
        this.products.push(product);
        this.inventory.set(product.id, 1);
    }

    updateProduct(id: string, product: Product): boolean {
        const index = this.products.findIndex(p => p.id === id);
        if (index !== -1) {
            this.products[index] = product;
            return true;
        }
        return false;
    }

    deleteProduct(id: string): boolean {
        const index = this.products.findIndex(p => p.id === id);
        if (index !== -1) {
            this.products.splice(index, 1);
            this.inventory.delete(id);
            return true;
        }
        return false;
    }

    checkAvailability(product: Product): boolean {
        return this.inventory.get(product.id) !== undefined;
    }
}

// Price calculator with discounts
class DiscountCalculator implements PriceCalculator {
    constructor(private discountPercent: number) {}

    calculatePrice(product: Product): number {
        return product.price * (1 - this.discountPercent / 100);
    }
}

// Example runner
export async function runISPExample(products: Product[]) {
    // Product viewer (read-only)
    console.log('Product Viewer (Read-only):');
    const viewer = new ProductViewer(products);
    console.log('All products:', viewer.getAllProducts());
    console.log('Single product (id=1):', viewer.getProduct('1'));

    // Inventory manager (full product management)
    console.log('\nInventory Manager:');
    const manager = new InventoryManager();
    
    // Add products to inventory
    products.forEach(product => manager.addProduct(product));
    
    // Check product availability
    console.log('Product availability:');
    products.forEach(product => {
        console.log(`${product.name}: ${manager.checkAvailability(product) ? 'In stock' : 'Out of stock'}`);
    });

    // Price calculator
    console.log('\nPrice Calculator (20% discount):');
    const calculator = new DiscountCalculator(20);
    products.forEach(product => {
        const discountedPrice = calculator.calculatePrice(product);
        console.log(`${product.name}: Original: $${product.price}, Discounted: $${discountedPrice.toFixed(2)}`);
    });
}

// Dependency Inversion Principle Example
import { Product } from '../interfaces';

// High-level abstractions
interface ProductRepository {
    save(product: Product): void;
    findById(id: string): Product | null;
    findAll(): Product[];
    delete(id: string): boolean;
}

interface NotificationService {
    notify(message: string): void;
}

interface PricingService {
    calculatePrice(product: Product): number;
}

// Low-level implementations
class InMemoryProductRepository implements ProductRepository {
    private products: Map<string, Product> = new Map();

    save(product: Product): void {
        this.products.set(product.id, { ...product });
    }

    findById(id: string): Product | null {
        return this.products.get(id) || null;
    }

    findAll(): Product[] {
        return Array.from(this.products.values());
    }

    delete(id: string): boolean {
        return this.products.delete(id);
    }
}

class EmailNotificationService implements NotificationService {
    notify(message: string): void {
        console.log(`📧 Email notification: ${message}`);
    }
}

class StandardPricingService implements PricingService {
    calculatePrice(product: Product): number {
        return product.price;
    }
}

// High-level module depending on abstractions
class ProductService {
    constructor(
        private repository: ProductRepository,
        private notificationService: NotificationService,
        private pricingService: PricingService
    ) {}

    addProduct(product: Product): void {
        this.repository.save(product);
        const price = this.pricingService.calculatePrice(product);
        this.notificationService.notify(
            `New product added: ${product.name} at $${price}`
        );
    }

    getProduct(id: string): Product | null {
        return this.repository.findById(id);
    }

    getAllProducts(): Product[] {
        return this.repository.findAll();
    }

    removeProduct(id: string): void {
        const product = this.repository.findById(id);
        if (product && this.repository.delete(id)) {
            this.notificationService.notify(
                `Product removed: ${product.name}`
            );
        }
    }
}

// Alternative implementations
class ConsoleNotificationService implements NotificationService {
    notify(message: string): void {
        console.log(`🔔 Console notification: ${message}`);
    }
}

class DiscountPricingService implements PricingService {
    constructor(private discountPercent: number) {}

    calculatePrice(product: Product): number {
        return product.price * (1 - this.discountPercent / 100);
    }
}

// Example runner
export async function runDIPExample(products: Product[]) {
    // Create instances with standard implementations
    console.log('Standard Product Service:');
    const standardService = new ProductService(
        new InMemoryProductRepository(),
        new EmailNotificationService(),
        new StandardPricingService()
    );

    // Add products
    products.forEach(product => standardService.addProduct(product));

    console.log('\nRetrieved Products:');
    console.log(standardService.getAllProducts());

    // Create instance with alternative implementations
    console.log('\nDiscounted Product Service with Console Notifications:');
    const discountedService = new ProductService(
        new InMemoryProductRepository(),
        new ConsoleNotificationService(),
        new DiscountPricingService(15) // 15% discount
    );

    // Add same products to discounted service
    products.forEach(product => discountedService.addProduct(product));

    // Remove a product
    console.log('\nRemoving a product:');
    discountedService.removeProduct('1');
}

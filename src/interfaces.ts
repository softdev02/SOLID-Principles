// Basic interfaces for SOLID principles demonstration
export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
}

// Interface Segregation Principle - Small, focused interfaces
export interface ProductFilter {
    apply(product: Product): boolean;
}

export interface PricingStrategy {
    calculatePrice(price: number): number;
}

export interface ProductStorage {
    save(product: Product): void;
    getById(id: string): Product | null;
    getAll(): Product[];
}

// Observer Pattern interfaces (optional)
export interface ProductObserver {
    update(product: Product): void;
}

export interface Subject {
    attach(observer: ProductObserver): void;
    detach(observer: ProductObserver): void;
    notify(product: Product): void;
}

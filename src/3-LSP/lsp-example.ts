// Liskov Substitution Principle Example
import { Product } from '../interfaces';

// Base Storage class with basic CRUD operations
abstract class Storage<T> {
    protected items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    abstract getById(id: string): T | null;
    abstract update(id: string, item: T): boolean;
    abstract delete(id: string): boolean;
}

// Product Storage implementation
class ProductStorage extends Storage<Product> {
    getById(id: string): Product | null {
        return this.items.find(item => item.id === id) || null;
    }

    update(id: string, product: Product): boolean {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            this.items[index] = product;
            return true;
        }
        return false;
    }

    delete(id: string): boolean {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            this.items.splice(index, 1);
            return true;
        }
        return false;
    }
}

// Premium Product Storage with additional logging
class PremiumProductStorage extends ProductStorage {
    add(product: Product): void {
        console.log(`Adding premium product: ${product.name}`);
        super.add(product);
    }

    update(id: string, product: Product): boolean {
        console.log(`Updating premium product: ${product.name}`);
        return super.update(id, product);
    }

    delete(id: string): boolean {
        const product = this.getById(id);
        if (product) {
            console.log(`Deleting premium product: ${product.name}`);
        }
        return super.delete(id);
    }
}

// Example runner
export async function runLSPExample(products: Product[]) {
    // Regular product storage
    console.log('Regular Product Storage:');
    const storage = new ProductStorage();
    
    // Add products
    products.forEach(product => storage.add(product));
    
    // Get a product
    const product = storage.getById('1');
    console.log('Retrieved product:', product);
    
    // Update a product
    const updated = storage.update('1', { ...products[0], price: 1300 });
    console.log('Update successful:', updated);
    console.log('Updated product:', storage.getById('1'));
    
    // Delete a product
    const deleted = storage.delete('2');
    console.log('Delete successful:', deleted);

    console.log('\nPremium Product Storage (with logging):');
    // Premium product storage (substitutable for regular storage)
    const premiumStorage = new PremiumProductStorage();
    
    // Same operations work with premium storage
    products.forEach(product => premiumStorage.add(product));
    
    const premiumProduct = premiumStorage.getById('3');
    console.log('Retrieved premium product:', premiumProduct);
    
    const updatedPremium = premiumStorage.update('3', { ...products[2], price: 550 });
    console.log('Premium update successful:', updatedPremium);
    
    const deletedPremium = premiumStorage.delete('4');
    console.log('Premium delete successful:', deletedPremium);
}

// Example demonstrating how to use the Open/Closed Principle implementation

import { Product } from '../interfaces';
import { 
    ProductFilter, 
    PriceSpecification, 
    CategorySpecification,
    AndSpecification,
    NameSpecification
} from '.';

export function runOCPExample() {

// Sample products
const products: Product[] = [
    { id: '1', name: 'Gaming Laptop', price: 1200, category: 'Electronics' },
    { id: '2', name: 'Programming Book', price: 45, category: 'Books' },
    { id: '3', name: 'Smartphone', price: 500, category: 'Electronics' },
    { id: '4', name: 'Coffee Maker', price: 100, category: 'Appliances' },
    { id: '5', name: 'Wireless Headphones', price: 150, category: 'Electronics' }
];

// Create filter instance
const productFilter = new ProductFilter();

// Create specifications
const affordableSpec = new PriceSpecification(0, 200);
const electronicsSpec = new CategorySpecification('Electronics');
const premiumSpec = new PriceSpecification(500, 2000);
const gamingSpec = new NameSpecification('gaming');

console.log('Demonstrating Open/Closed Principle:');

// Filter affordable products
console.log('\nAffordable Products (under $200):');
const affordableProducts = productFilter.filter(products, affordableSpec);
affordableProducts.forEach((p: Product) => console.log(`- ${p.name}: $${p.price}`));

// Filter electronics
console.log('\nElectronics Products:');
const electronicsProducts = productFilter.filter(products, electronicsSpec);
electronicsProducts.forEach((p: Product) => console.log(`- ${p.name}: $${p.price}`));

// Combined filter: affordable electronics
console.log('\nAffordable Electronics:');
const affordableElectronicsSpec = new AndSpecification([affordableSpec, electronicsSpec]);
const affordableElectronics = productFilter.filter(products, affordableElectronicsSpec);
affordableElectronics.forEach((p: Product) => console.log(`- ${p.name}: $${p.price}`));

// Filter premium electronics
console.log('\nPremium Electronics:');
const premiumElectronicsSpec = new AndSpecification([premiumSpec, electronicsSpec]);
const premiumElectronics = productFilter.filter(products, premiumElectronicsSpec);
premiumElectronics.forEach((p: Product) => console.log(`- ${p.name}: $${p.price}`));

// Filter gaming products
console.log('\nGaming Products:');
const gamingProducts = productFilter.filter(products, gamingSpec);
gamingProducts.forEach((p: Product) => console.log(`- ${p.name}: $${p.price}`));
}

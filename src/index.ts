// Main entry point demonstrating all SOLID principles

import { Product } from './interfaces';
import { runSRPExample } from './1-SRP/srp-example';
import { runOCPExample } from './2-OCP/example';
import { runLSPExample } from './3-LSP/lsp-example';
import { runISPExample } from './4-ISP/isp-example';
import { runDIPExample } from './5-DIP/dip-example';

console.log('SOLID Principles Demonstration\n');

// Sample products for all examples
const products: Product[] = [
    { id: '1', name: 'Gaming Laptop', price: 1200, category: 'Electronics' },
    { id: '2', name: 'Programming Book', price: 45, category: 'Books' },
    { id: '3', name: 'Smartphone', price: 500, category: 'Electronics' },
    { id: '4', name: 'Coffee Maker', price: 100, category: 'Appliances' },
    { id: '5', name: 'Wireless Headphones', price: 150, category: 'Electronics' }
];

// Run all SOLID principle examples
async function runAllExamples() {
    console.log('1. Single Responsibility Principle Example:');
    console.log('----------------------------------------');
    await runSRPExample(products);
    console.log('\n');

    console.log('2. Open/Closed Principle Example:');
    console.log('--------------------------------');
    runOCPExample();
    console.log('\n');

    console.log('3. Liskov Substitution Principle Example:');
    console.log('----------------------------------------');
    await runLSPExample(products);
    console.log('\n');

    console.log('4. Interface Segregation Principle Example:');
    console.log('------------------------------------------');
    await runISPExample(products);
    console.log('\n');

    console.log('5. Dependency Inversion Principle Example:');
    console.log('----------------------------------------');
    await runDIPExample(products);
}

// Run the examples
runAllExamples().catch(console.error);

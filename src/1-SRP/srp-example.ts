// Single Responsibility Principle Example
import { Product } from '../interfaces';

// Each class has a single responsibility

// Responsibility: Product data validation
class ProductValidator {
    validate(product: Product): boolean {
        return (
            product.id.length > 0 &&
            product.name.length > 0 &&
            product.price >= 0 &&
            product.category.length > 0
        );
    }
}

// Responsibility: Product price calculations
class PriceCalculator {
    calculateDiscount(product: Product, discountPercent: number): number {
        return product.price * (1 - discountPercent / 100);
    }

    calculateTax(product: Product, taxRate: number): number {
        return product.price * (1 + taxRate / 100);
    }
}

// Responsibility: Product display formatting
class ProductFormatter {
    format(product: Product): string {
        return `${product.name} (${product.category}) - $${product.price.toFixed(2)}`;
    }

    formatList(products: Product[]): string[] {
        return products.map(product => this.format(product));
    }
}

// Example runner
export async function runSRPExample(products: Product[]) {
    const validator = new ProductValidator();
    const calculator = new PriceCalculator();
    const formatter = new ProductFormatter();

    console.log('Product Validation:');
    products.forEach(product => {
        const isValid = validator.validate(product);
        console.log(`- ${product.name}: ${isValid ? 'Valid' : 'Invalid'}`);
    });

    console.log('\nPrice Calculations:');
    products.forEach(product => {
        const discountedPrice = calculator.calculateDiscount(product, 10);
        const priceWithTax = calculator.calculateTax(product, 8);
        console.log(`- ${product.name}:`);
        console.log(`  Original: $${product.price}`);
        console.log(`  With 10% discount: $${discountedPrice.toFixed(2)}`);
        console.log(`  With 8% tax: $${priceWithTax.toFixed(2)}`);
    });

    console.log('\nFormatted Product List:');
    const formattedList = formatter.formatList(products);
    formattedList.forEach(item => console.log(`- ${item}`));
}

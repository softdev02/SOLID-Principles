// 5. Dependency Inversion Principle Example
import { Product } from '../interfaces';
import { IProductReader, IProductWriter, IProductPricing, IProductValidator } from '../4-ISP/interface-segregation';

// High-level module depending on abstractions
export class ProductService {
    constructor(
        private reader: IProductReader,
        private writer: IProductWriter,
        private pricing: IProductPricing,
        private validator: IProductValidator
    ) {}

    addProduct(product: Product): boolean {
        if (!this.validator.validate(product)) {
            return false;
        }

        this.writer.saveProduct(product);
        return true;
    }

    getProduct(id: string): Product | null {
        return this.reader.getProduct(id);
    }

    calculatePrice(id: string): number | null {
        const product = this.getProduct(id);
        if (!product) return null;
        return this.pricing.calculatePrice(product);
    }
}

// Low-level modules implementing the interfaces
export class SimpleProductPricing implements IProductPricing {
    calculatePrice(product: Product): number {
        return product.price;
    }
}

export class BasicProductValidator implements IProductValidator {
    validate(product: Product): boolean {
        return product.id.length > 0 && 
               product.name.length > 0 && 
               product.price >= 0;
    }
}

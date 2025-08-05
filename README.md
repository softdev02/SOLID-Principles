# SOLID Principles Demo

A simple TypeScript project demonstrating SOLID principles using a product management system. This project provides practical examples of how to implement each SOLID principle in a real-world scenario.

## What are SOLID Principles?

SOLID is an acronym for five object-oriented design principles intended to make software designs more maintainable, flexible, and easy to understand:

- **S**ingle Responsibility Principle
- **O**pen/Closed Principle
- **L**iskov Substitution Principle
- **I**nterface Segregation Principle
- **D**ependency Inversion Principle

## Project Structure

- `src/interfaces.ts` - Contains the core interfaces following Interface Segregation Principle
- `src/1-single-responsibility.ts` - Demonstrates Single Responsibility Principle
- `src/2-OCP/` - Contains Open/Closed Principle implementation and examples
  - `open-closed.ts` - Core OCP implementations
  - `example.ts` - Example usage of OCP pattern

## SOLID Principles Demonstrated

1. **Single Responsibility Principle (SRP)**
   - Definition: A class should have only one reason to change
   - Example: `ProductManager` class handles only product management operations
   - Implementation:
     - Separate classes for filtering (`ProductFilter`)
     - Separate classes for pricing strategies (`PricingStrategy`)
     - Each class has a single, well-defined purpose

2. **Open/Closed Principle (OCP)**
   - Definition: Software entities should be open for extension but closed for modification
   - Example: Product filtering system that can be extended without modifying existing code
   - Implementation:
     - Base `ProductSpecification` interface for defining filters
     - New filters can be added by implementing new specification classes
     - Examples: `PriceSpecification`, `CategorySpecification`, `NameSpecification`
     - Composite specifications (`AndSpecification`) for combining filters

3. **Liskov Substitution Principle (LSP)**
   - Definition: Objects of a superclass should be replaceable with objects of its subclasses without breaking the application
   - Example: All product filters and pricing strategies are interchangeable
   - Implementation:
     - Any `ProductSpecification` implementation can be used in the filter system
     - All pricing strategies work seamlessly through the `PricingStrategy` interface

4. **Interface Segregation Principle (ISP)**
   - Definition: No client should be forced to depend on methods it does not use
   - Example: Separate interfaces for different aspects of product management
   - Implementation:
     - `ProductFilter` interface for filtering functionality
     - `PricingStrategy` interface for pricing calculations
     - `ProductStorage` interface for data persistence
     - Each interface serves a specific, focused purpose

5. **Dependency Inversion Principle (DIP)**
   - Definition: High-level modules should depend on abstractions, not concrete implementations
   - Example: ProductManager depends on interfaces rather than concrete classes
   - Implementation:
     - High-level modules work with `ProductFilter` and `PricingStrategy` interfaces
     - Concrete implementations are plugged in through dependency injection
     - Easy to swap implementations without changing the core logic

## Running the Examples

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the TypeScript files:
   ```bash
   npm run build
   ```

3. Run the OCP example:
   ```bash
   npm start
   ```

## Example Output

The OCP example demonstrates:
```
Affordable Products (under $200):
- Programming Book: $45
- Coffee Maker: $100
- Wireless Headphones: $150

Electronics Products:
- Gaming Laptop: $1200
- Smartphone: $500
- Wireless Headphones: $150

Affordable Electronics:
- Wireless Headphones: $150

Premium Electronics:
- Gaming Laptop: $1200
- Smartphone: $500

Gaming Products:
- Gaming Laptop: $1200
```

This output shows how different specifications can be:
- Used individually (price filter, category filter)
- Combined using AND specifications
- Extended with new types (name-based filtering)

## Benefits of SOLID Principles

1. **Maintainability**: Each class has a single responsibility, making the code easier to maintain
2. **Flexibility**: New features can be added without modifying existing code
3. **Reusability**: Interfaces and abstractions promote code reuse
4. **Testability**: Smaller, focused classes and interfaces are easier to test
5. **Scalability**: The codebase can grow without becoming complex or tightly coupled

# Product Inventory System — Spring Boot (Eclipse)

## Important design note
The requested scenario says to store products temporarily using a `List`. Therefore, product CRUD operations use `InMemoryProductRepository`, which stores products in an `ArrayList`. Data is cleared whenever the application stops.

The `Product`, `Profile`, `Result`, and `Audit` classes also demonstrate JPA entity mapping, relationships, auditing, cascade types, and fetch strategies. Those JPA annotations are **not being used for database persistence in this List-based version**. A real JPA repository/database would be needed to execute those mappings and fetch strategies.

## Requirements
- JDK 17
- Eclipse IDE for Enterprise Java and Web Developers (or Eclipse with Spring Tools)
- Maven (Eclipse can use the included Maven wrapper support or an installed Maven)

## Import into Eclipse
1. Extract `ProductInventorySystem.zip`.
2. Open Eclipse.
3. Select **File → Import → Maven → Existing Maven Projects**.
4. Browse to the extracted `ProductInventorySystem` folder.
5. Select the project `pom.xml`, then click **Finish**.
6. Right-click the project → **Maven → Update Project**.
7. Wait for dependencies and MapStruct annotation processing to finish.
8. Open `ProductInventoryApplication.java`.
9. Right-click → **Run As → Spring Boot App** (or **Java Application**).

## API endpoints
Base URL: `http://localhost:8080/api/products`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/products` | Add product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/{productId}` | Get product by ID |
| GET | `/api/products/category/{category}` | Filter by category |
| GET | `/api/products/search?keyword=phone` | Search by product name |
| PUT | `/api/products/{productId}` | Update product |
| DELETE | `/api/products/{productId}` | Delete product |

Swagger UI: `http://localhost:8080/swagger-ui.html`

## Example POST request
```json
{
  "productName": "Samsung Galaxy Phone",
  "category": "Electronics",
  "stock": 25,
  "price": 45999.0
}
```

## Example validation failures
- Empty `productName` → `Product name is mandatory`
- Negative `stock` → `Stock cannot be negative`
- Zero or negative `price` → `Price should be greater than zero`
- Missing stock or price → required-field validation message

## Main concepts included
- `@Entity`, `@Table`, `@Id`, `@MappedSuperclass`, `@EntityListeners`
- `@CreatedDate`, `@LastModifiedDate`, `@EnableJpaAuditing`
- `@OneToOne`, `@OneToMany`, `@ManyToOne`
- `FetchType.LAZY`, `CascadeType.ALL`
- Request DTO validation with `@Valid`, `@NotBlank`, `@NotNull`, `@Min`, `@Positive`
- MapStruct mapper interface
- Repository interface and custom in-memory implementation
- Service interface and implementation
- REST controller, `@RequestBody`, `@PathVariable`, `@RequestParam`
- `@RestControllerAdvice` and `@ExceptionHandler`
- Security configuration, OpenAPI/Swagger, SLF4J logging, scheduled task, bean configuration

## Notes
- The scheduler logs the current number of in-memory products every 60 seconds.
- Spring Boot's default SLF4J/Logback logging is used; no separate logger dependency is required.
- Security is configured to permit all requests for beginner testing. Do not use this open configuration in a production system.
- To use actual JPA persistence later, configure a datasource (for example MySQL), add a `JpaRepository`, and move product storage from the in-memory repository to the database.

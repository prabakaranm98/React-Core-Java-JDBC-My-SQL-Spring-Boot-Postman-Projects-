package com.example.inventory.repository;

import com.example.inventory.entity.Product;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class InMemoryProductRepository implements ProductRepository {
    private final List<Product> products = new ArrayList<>();
    private final AtomicLong idGenerator = new AtomicLong(1000);

    @Override
    public synchronized Product save(Product product) {
        if (product.getProductId() == null) {
            product.setProductId(idGenerator.incrementAndGet());
            products.add(product);
            return product;
        }

        for (int i = 0; i < products.size(); i++) {
            if (products.get(i).getProductId().equals(product.getProductId())) {
                products.set(i, product);
                return product;
            }
        }
        products.add(product);
        return product;
    }

    @Override
    public synchronized List<Product> findAll() {
        return new ArrayList<>(products);
    }

    @Override
    public synchronized Optional<Product> findById(Long productId) {
        return products.stream()
                .filter(p -> p.getProductId().equals(productId))
                .findFirst();
    }

    @Override
    public synchronized List<Product> findByCategory(String category) {
        return products.stream()
                .filter(p -> p.getCategory().equalsIgnoreCase(category))
                .toList();
    }

    @Override
    public synchronized List<Product> findByProductNameContainingIgnoreCase(String keyword) {
        return products.stream()
                .filter(p -> p.getProductName().toLowerCase().contains(keyword.toLowerCase()))
                .toList();
    }

    @Override
    public synchronized boolean existsById(Long productId) {
        return products.stream().anyMatch(p -> p.getProductId().equals(productId));
    }

    @Override
    public synchronized void deleteById(Long productId) {
        products.removeIf(p -> p.getProductId().equals(productId));
    }
}

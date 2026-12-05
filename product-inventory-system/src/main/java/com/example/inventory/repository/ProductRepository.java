package com.example.inventory.repository;

import com.example.inventory.entity.Product;
import java.util.List;
import java.util.Optional;

public interface ProductRepository {
    Product save(Product product);
    List<Product> findAll();
    Optional<Product> findById(Long productId);
    List<Product> findByCategory(String category);
    List<Product> findByProductNameContainingIgnoreCase(String keyword);
    boolean existsById(Long productId);
    void deleteById(Long productId);
}

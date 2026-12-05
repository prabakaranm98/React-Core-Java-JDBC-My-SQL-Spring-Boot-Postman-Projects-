package com.example.inventory.service;

import com.example.inventory.dto.request.ProductRequest;
import com.example.inventory.dto.response.ProductResponse;
import java.util.List;

public interface ProductService {
    ProductResponse addProduct(ProductRequest request);
    List<ProductResponse> getAllProducts();
    ProductResponse getProductById(Long productId);
    List<ProductResponse> getProductsByCategory(String category);
    List<ProductResponse> searchProducts(String keyword);
    ProductResponse updateProduct(Long productId, ProductRequest request);
    void deleteProduct(Long productId);
}

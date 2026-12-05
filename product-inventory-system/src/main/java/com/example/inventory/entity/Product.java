package com.example.inventory.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
public class Product extends Audit {
    @Id
    private Long productId; // Assigned by the in-memory repository; no database ID generator is used.

    @Column(nullable = false)
    private String productName;

    private String category;
    private Integer stock;
    private Double price;

    // JPA example: one Product has one Profile. LAZY avoids loading it until requested.
    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Profile profile;

    // JPA example: one Product can have many inventory result/history rows.
    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Result> results = new ArrayList<>();

    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public Integer getStock() { return stock; }
    public void setStock(Integer stock) { this.stock = stock; }
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    public Profile getProfile() { return profile; }
    public void setProfile(Profile profile) { this.profile = profile; }
    public List<Result> getResults() { return results; }
    public void setResults(List<Result> results) { this.results = results; }
}

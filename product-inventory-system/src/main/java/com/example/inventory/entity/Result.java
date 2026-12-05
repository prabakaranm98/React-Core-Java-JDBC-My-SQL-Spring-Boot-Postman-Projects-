package com.example.inventory.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "inventory_results")
public class Result extends Audit {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long resultId;

    private String action; // STOCK_ADDED, STOCK_REMOVED, STOCK_UPDATED
    private Integer quantityChanged;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id")
    private Product product;

    public Long getResultId() { return resultId; }
    public void setResultId(Long resultId) { this.resultId = resultId; }
    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
    public Integer getQuantityChanged() { return quantityChanged; }
    public void setQuantityChanged(Integer quantityChanged) { this.quantityChanged = quantityChanged; }
    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }
}

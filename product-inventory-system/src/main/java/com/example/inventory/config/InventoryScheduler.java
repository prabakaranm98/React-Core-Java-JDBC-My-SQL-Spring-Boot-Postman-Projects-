package com.example.inventory.config;

import com.example.inventory.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class InventoryScheduler {
    private static final Logger log = LoggerFactory.getLogger(InventoryScheduler.class);
    private final ProductRepository productRepository;

    public InventoryScheduler(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Runs every 60 seconds and reports how many products are currently stored.
    @Scheduled(fixedRate = 60000)
    public void reportInventoryCount() {
        log.info("Current in-memory product count: {}", productRepository.findAll().size());
    }
}

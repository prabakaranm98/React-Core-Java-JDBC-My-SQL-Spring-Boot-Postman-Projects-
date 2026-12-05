package com.example.inventory.mapper;

import com.example.inventory.dto.request.ProductRequest;
import com.example.inventory.dto.response.ProductResponse;
import com.example.inventory.entity.Product;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-12-05T13:29:05+0530",
    comments = "version: 1.6.3, compiler: Eclipse JDT (IDE) 3.47.0.v20261112-1300, environment: Java 25.0.5.1 (Eclipse Adoptium)"
)
@Component
public class ProductMapperImpl implements ProductMapper {

    @Override
    public Product toEntity(ProductRequest request) {
        if ( request == null ) {
            return null;
        }

        Product product = new Product();

        product.setProductName( request.getProductName() );
        product.setCategory( request.getCategory() );
        product.setStock( request.getStock() );
        product.setPrice( request.getPrice() );

        return product;
    }

    @Override
    public ProductResponse toResponse(Product product) {
        if ( product == null ) {
            return null;
        }

        ProductResponse productResponse = new ProductResponse();

        productResponse.setProductId( product.getProductId() );
        productResponse.setProductName( product.getProductName() );
        productResponse.setCategory( product.getCategory() );
        productResponse.setStock( product.getStock() );
        productResponse.setPrice( product.getPrice() );
        productResponse.setCreatedAt( product.getCreatedAt() );
        productResponse.setUpdatedAt( product.getUpdatedAt() );

        return productResponse;
    }

    @Override
    public void updateEntity(ProductRequest request, Product product) {
        if ( request == null ) {
            return;
        }

        product.setProductName( request.getProductName() );
        product.setCategory( request.getCategory() );
        product.setStock( request.getStock() );
        product.setPrice( request.getPrice() );
    }
}

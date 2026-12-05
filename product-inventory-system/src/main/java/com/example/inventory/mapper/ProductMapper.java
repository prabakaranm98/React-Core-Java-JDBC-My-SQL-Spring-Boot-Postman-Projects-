package com.example.inventory.mapper;

import com.example.inventory.dto.request.ProductRequest;
import com.example.inventory.dto.response.ProductResponse;
import com.example.inventory.entity.Product;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface ProductMapper {
    @Mapping(target = "productId", ignore = true)
    @Mapping(target = "profile", ignore = true)
    @Mapping(target = "results", ignore = true)
    Product toEntity(ProductRequest request);

    ProductResponse toResponse(Product product);

    @Mapping(target = "productId", ignore = true)
    @Mapping(target = "profile", ignore = true)
    @Mapping(target = "results", ignore = true)
    void updateEntity(ProductRequest request, @MappingTarget Product product);
}

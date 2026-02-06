package com.company.inventory.repository;

import java.util.List;
import java.util.UUID;

import com.company.inventory.domain.ProductMaterial;

import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;

@ApplicationScoped
public class ProductMaterialRepository implements PanacheRepositoryBase<ProductMaterial, UUID> {

    public List<ProductMaterial> listByProductId(UUID productId) {
        return list("product.id", productId);
    }
}

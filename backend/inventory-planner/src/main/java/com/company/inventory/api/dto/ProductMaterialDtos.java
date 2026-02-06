package com.company.inventory.api.dto;

import java.math.BigDecimal;
import java.util.UUID;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class ProductMaterialDtos {

    public record ProductMaterialResponse(UUID id, UUID productId, UUID rawMaterialId, BigDecimal quantityRequired) { }

    public record ProductMaterialRequest(
        @NotNull UUID productId,
        @NotNull UUID rawMaterialId,
        @NotNull @Positive BigDecimal quantityRequired
    ) { }
}

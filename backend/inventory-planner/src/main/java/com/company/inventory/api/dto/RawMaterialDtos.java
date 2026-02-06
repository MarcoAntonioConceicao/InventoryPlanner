package com.company.inventory.api.dto;

import java.math.BigDecimal;
import java.util.UUID;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public class RawMaterialDtos {

    public record RawMaterialResponse(UUID id, String code, String name, BigDecimal stockQuantity) { }

    public record RawMaterialRequest(
        @NotBlank String code,
        @NotBlank String name,
        @NotNull @PositiveOrZero BigDecimal stockQuantity
    ) { }
}

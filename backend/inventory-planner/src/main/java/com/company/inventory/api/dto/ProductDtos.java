package com.company.inventory.api.dto;

import java.math.BigDecimal;
import java.util.UUID;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public class ProductDtos {

    public record ProductResponse(UUID id, String code, String name, BigDecimal unitPrice) { }

    public record ProductRequest(
        @NotBlank String code,
        @NotBlank String name,
        @NotNull @PositiveOrZero BigDecimal unitPrice
    ) { }
}

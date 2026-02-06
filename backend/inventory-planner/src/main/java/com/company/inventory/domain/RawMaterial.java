package com.company.inventory.domain;

import java.math.BigDecimal;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "raw_material")
public class RawMaterial {

    @Id
    public UUID id;

    @Column(nullable = false, unique = true, length = 50)
    public String code;

    @Column(nullable = false, length = 120)
    public String name;

    @Column(name = "stock_quantity", nullable = false, precision = 19, scale = 3)
    public BigDecimal stockQuantity;
}

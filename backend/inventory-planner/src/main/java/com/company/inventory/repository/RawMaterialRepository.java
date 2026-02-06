package com.company.inventory.repository;

import java.util.UUID;

import com.company.inventory.domain.RawMaterial;

import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;

@ApplicationScoped
public class RawMaterialRepository implements PanacheRepositoryBase<RawMaterial, UUID> { }

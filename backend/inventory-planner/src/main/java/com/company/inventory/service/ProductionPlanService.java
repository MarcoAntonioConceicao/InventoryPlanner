package com.company.inventory.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import com.company.inventory.domain.Product;
import com.company.inventory.domain.ProductMaterial;
import com.company.inventory.domain.RawMaterial;
import com.company.inventory.repository.ProductMaterialRepository;
import com.company.inventory.repository.ProductRepository;
import com.company.inventory.repository.RawMaterialRepository;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;

@ApplicationScoped
public class ProductionPlanService {

    @Inject ProductRepository productRepository;
    @Inject RawMaterialRepository rawMaterialRepository;
    @Inject ProductMaterialRepository productMaterialRepository;

    public record PlanRawMaterial(UUID rawMaterialId, String rawMaterialCode, String rawMaterialName,
                                  BigDecimal requiredPerUnit, BigDecimal stockBefore, BigDecimal stockAfter) {}

    public record PlanItem(UUID productId, String productCode, String productName, BigDecimal unitPrice,
                           BigDecimal suggestedQuantity, BigDecimal totalValue,
                           List<PlanRawMaterial> materials) {}

    public record ProductionPlan(Instant generatedAt, String currency, List<PlanItem> items,
                                 BigDecimal grandTotalValue,
                                 Map<UUID, BigDecimal> remainingStock) {}

    @Transactional
    public ProductionPlan generatePlan() {
        var rawMaterials = rawMaterialRepository.listAll();
        Map<UUID, BigDecimal> remaining = new HashMap<>();
        for (RawMaterial rm : rawMaterials) {
            remaining.put(rm.id, rm.stockQuantity);
        }

        var products = productRepository.listAll();
        products.sort(Comparator.comparing((Product p) -> p.unitPrice).reversed());

        List<PlanItem> planItems = new ArrayList<>();
        BigDecimal grandTotal = BigDecimal.ZERO;

        for (Product product : products) {
            List<ProductMaterial> bom = productMaterialRepository.listByProductId(product.id);
            if (bom.isEmpty()) continue;

            BigDecimal maxUnits = null;
            for (ProductMaterial pm : bom) {
                BigDecimal stock = remaining.getOrDefault(pm.rawMaterial.id, BigDecimal.ZERO);
                BigDecimal possible = stock.divide(pm.quantityRequired, 0, RoundingMode.FLOOR);
                maxUnits = (maxUnits == null) ? possible : maxUnits.min(possible);
            }

            if (maxUnits == null || maxUnits.compareTo(BigDecimal.ZERO) <= 0) {
                continue;
            }

            List<PlanRawMaterial> materialDetails = new ArrayList<>();
            for (ProductMaterial pm : bom) {
                BigDecimal before = remaining.getOrDefault(pm.rawMaterial.id, BigDecimal.ZERO);
                BigDecimal consumption = pm.quantityRequired.multiply(maxUnits);
                BigDecimal after = before.subtract(consumption);
                remaining.put(pm.rawMaterial.id, after);

                materialDetails.add(new PlanRawMaterial(
                    pm.rawMaterial.id, pm.rawMaterial.code, pm.rawMaterial.name,
                    pm.quantityRequired, before, after
                ));
            }

            BigDecimal totalValue = product.unitPrice.multiply(maxUnits);
            grandTotal = grandTotal.add(totalValue);

            planItems.add(new PlanItem(
                product.id, product.code, product.name, product.unitPrice,
                maxUnits, totalValue, materialDetails
            ));
        }

        return new ProductionPlan(Instant.now(), "BRL", planItems, grandTotal, remaining);
    }
}

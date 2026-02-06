package com.company.inventory.service;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.Test;

import io.quarkus.test.junit.QuarkusTest;
import jakarta.inject.Inject;

@QuarkusTest
class ProductionPlanServiceTest {

    @Inject
    ProductionPlanService service;

    @Test
    void shouldGeneratePlan() {
        var plan = service.generatePlan();
        assertNotNull(plan);
        assertNotNull(plan.items());
        assertNotNull(plan.grandTotalValue());
    }
}

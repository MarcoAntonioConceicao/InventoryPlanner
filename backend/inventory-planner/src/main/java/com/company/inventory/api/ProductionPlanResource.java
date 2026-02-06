package com.company.inventory.api;

import com.company.inventory.service.ProductionPlanService;
import com.company.inventory.service.ProductionPlanService.ProductionPlan;

import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

@Path("/api/production-plan")
@Produces(MediaType.APPLICATION_JSON)
public class ProductionPlanResource {

    @Inject ProductionPlanService service;

    @GET
    public ProductionPlan get() {
        return service.generatePlan();
    }
}

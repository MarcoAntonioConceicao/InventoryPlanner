package com.company.inventory.api;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

import org.junit.jupiter.api.Test;

import io.quarkus.test.junit.QuarkusTest;

@QuarkusTest
class ProductionPlanResourceTest {

    @Test
    void shouldReturnProductionPlan() {
        given()
          .when().get("/api/production-plan")
          .then()
          .statusCode(200)
          .body("currency", equalTo("BRL"))
          .body("grandTotalValue", notNullValue())
          .body("items", notNullValue());
    }
}

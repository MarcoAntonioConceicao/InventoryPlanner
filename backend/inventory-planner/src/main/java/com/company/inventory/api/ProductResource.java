package com.company.inventory.api;

import java.util.List;
import java.util.UUID;

import com.company.inventory.api.dto.ProductDtos.ProductRequest;
import com.company.inventory.api.dto.ProductDtos.ProductResponse;
import com.company.inventory.domain.Product;
import com.company.inventory.repository.ProductRepository;

import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;

@Path("/api/products")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public class ProductResource {

    @Inject ProductRepository repository;

    @GET
    public List<ProductResponse> list() {
        return repository.listAll().stream()
            .map(p -> new ProductResponse(p.id, p.code, p.name, p.unitPrice))
            .toList();
    }

    @GET
    @Path("{id}")
    public ProductResponse get(@PathParam("id") UUID id) {
        Product p = repository.findById(id);
        if (p == null) throw new NotFoundException();
        return new ProductResponse(p.id, p.code, p.name, p.unitPrice);
    }

    @POST
    @Transactional
    public ProductResponse create(@Valid ProductRequest req) {
        Product p = new Product();
        p.id = UUID.randomUUID();
        p.code = req.code();
        p.name = req.name();
        p.unitPrice = req.unitPrice();
        repository.persist(p);
        return new ProductResponse(p.id, p.code, p.name, p.unitPrice);
    }

    @PUT
    @Path("{id}")
    @Transactional
    public ProductResponse update(@PathParam("id") UUID id, @Valid ProductRequest req) {
        Product p = repository.findById(id);
        if (p == null) throw new NotFoundException();
        p.code = req.code();
        p.name = req.name();
        p.unitPrice = req.unitPrice();
        return new ProductResponse(p.id, p.code, p.name, p.unitPrice);
    }

    @DELETE
    @Path("{id}")
    @Transactional
    public void delete(@PathParam("id") UUID id) {
        boolean deleted = repository.deleteById(id);
        if (!deleted) throw new NotFoundException();
    }
}

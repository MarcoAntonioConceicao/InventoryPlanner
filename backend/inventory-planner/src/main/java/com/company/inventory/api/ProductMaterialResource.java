package com.company.inventory.api;

import java.util.List;
import java.util.UUID;

import com.company.inventory.api.dto.ProductMaterialDtos.ProductMaterialRequest;
import com.company.inventory.api.dto.ProductMaterialDtos.ProductMaterialResponse;
import com.company.inventory.domain.ProductMaterial;
import com.company.inventory.repository.ProductMaterialRepository;
import com.company.inventory.repository.ProductRepository;
import com.company.inventory.repository.RawMaterialRepository;

import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;

@Path("/api/product-materials")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public class ProductMaterialResource {

    @Inject ProductMaterialRepository repository;
    @Inject ProductRepository productRepository;
    @Inject RawMaterialRepository rawMaterialRepository;

    @GET
    public List<ProductMaterialResponse> list(@QueryParam("productId") UUID productId) {
        var list = (productId == null) ? repository.listAll() : repository.listByProductId(productId);
        return list.stream()
            .map(pm -> new ProductMaterialResponse(pm.id, pm.product.id, pm.rawMaterial.id, pm.quantityRequired))
            .toList();
    }

    @POST
    @Transactional
    public ProductMaterialResponse create(@Valid ProductMaterialRequest req) {
        var product = productRepository.findById(req.productId());
        if (product == null) throw new NotFoundException("Product not found");

        var rawMaterial = rawMaterialRepository.findById(req.rawMaterialId());
        if (rawMaterial == null) throw new NotFoundException("Raw material not found");

        ProductMaterial pm = new ProductMaterial();
        pm.id = UUID.randomUUID();
        pm.product = product;
        pm.rawMaterial = rawMaterial;
        pm.quantityRequired = req.quantityRequired();

        repository.persist(pm);
        return new ProductMaterialResponse(pm.id, pm.product.id, pm.rawMaterial.id, pm.quantityRequired);
    }

    @PUT
    @Path("{id}")
    @Transactional
    public ProductMaterialResponse update(@PathParam("id") UUID id, @Valid ProductMaterialRequest req) {
        ProductMaterial pm = repository.findById(id);
        if (pm == null) throw new NotFoundException();

        var product = productRepository.findById(req.productId());
        if (product == null) throw new NotFoundException("Product not found");

        var rawMaterial = rawMaterialRepository.findById(req.rawMaterialId());
        if (rawMaterial == null) throw new NotFoundException("Raw material not found");

        pm.product = product;
        pm.rawMaterial = rawMaterial;
        pm.quantityRequired = req.quantityRequired();

        return new ProductMaterialResponse(pm.id, pm.product.id, pm.rawMaterial.id, pm.quantityRequired);
    }

    @DELETE
    @Path("{id}")
    @Transactional
    public void delete(@PathParam("id") UUID id) {
        boolean deleted = repository.deleteById(id);
        if (!deleted) throw new NotFoundException();
    }
}

package com.company.inventory.api;

import java.util.List;
import java.util.UUID;

import com.company.inventory.api.dto.RawMaterialDtos.RawMaterialRequest;
import com.company.inventory.api.dto.RawMaterialDtos.RawMaterialResponse;
import com.company.inventory.domain.RawMaterial;
import com.company.inventory.repository.RawMaterialRepository;

import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;

@Path("/api/raw-materials")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public class RawMaterialResource {

    @Inject RawMaterialRepository repository;

    @GET
    public List<RawMaterialResponse> list() {
        return repository.listAll().stream()
            .map(rm -> new RawMaterialResponse(rm.id, rm.code, rm.name, rm.stockQuantity))
            .toList();
    }

    @GET
    @Path("{id}")
    public RawMaterialResponse get(@PathParam("id") UUID id) {
        RawMaterial rm = repository.findById(id);
        if (rm == null) throw new NotFoundException();
        return new RawMaterialResponse(rm.id, rm.code, rm.name, rm.stockQuantity);
    }

    @POST
    @Transactional
    public RawMaterialResponse create(@Valid RawMaterialRequest req) {
        RawMaterial rm = new RawMaterial();
        rm.id = UUID.randomUUID();
        rm.code = req.code();
        rm.name = req.name();
        rm.stockQuantity = req.stockQuantity();
        repository.persist(rm);
        return new RawMaterialResponse(rm.id, rm.code, rm.name, rm.stockQuantity);
    }

    @PUT
    @Path("{id}")
    @Transactional
    public RawMaterialResponse update(@PathParam("id") UUID id, @Valid RawMaterialRequest req) {
        RawMaterial rm = repository.findById(id);
        if (rm == null) throw new NotFoundException();
        rm.code = req.code();
        rm.name = req.name();
        rm.stockQuantity = req.stockQuantity();
        return new RawMaterialResponse(rm.id, rm.code, rm.name, rm.stockQuantity);
    }

    @DELETE
    @Path("{id}")
    @Transactional
    public void delete(@PathParam("id") UUID id) {
        boolean deleted = repository.deleteById(id);
        if (!deleted) throw new NotFoundException();
    }
}

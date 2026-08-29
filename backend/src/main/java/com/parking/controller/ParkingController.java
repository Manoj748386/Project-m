package com.parking.controller;

import com.parking.model.ParkingSlot;
import com.parking.repository.ParkingRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/parking")
@CrossOrigin(origins = "*")
public class ParkingController {

    private final ParkingRepository repository;

    public ParkingController(ParkingRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<ParkingSlot> getSlots() {
        return repository.findAll();
    }

    @PostMapping("/park")
    public ResponseEntity<?> parkVehicle(@RequestBody String vehicleNumber) {
        vehicleNumber = vehicleNumber.replace("\"", "").trim();

        if (vehicleNumber.isEmpty()) {
            return ResponseEntity.badRequest().body("Vehicle number is required");
        }

        var slot = repository.findFirstByOccupiedFalseOrderBySlotNumberAsc();

        if (slot.isEmpty()) {
            return ResponseEntity.badRequest().body("No parking slot available");
        }

        ParkingSlot parkingSlot = slot.get();
        parkingSlot.setOccupied(true);
        parkingSlot.setVehicleNumber(vehicleNumber);
        repository.save(parkingSlot);

        return ResponseEntity.ok(parkingSlot);
    }

    @PutMapping("/{id}/vacate")
    public ResponseEntity<?> vacateSlot(@PathVariable Long id) {
        var slot = repository.findById(id);

        if (slot.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        ParkingSlot parkingSlot = slot.get();
        parkingSlot.setOccupied(false);
        parkingSlot.setVehicleNumber(null);
        repository.save(parkingSlot);

        return ResponseEntity.ok(parkingSlot);
    }
}

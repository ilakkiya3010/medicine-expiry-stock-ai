
package com.medai.backend_springboot.controller;

import com.medai.backend_springboot.model.Medicine;
import com.medai.backend_springboot.service.MedicineService;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
@RestController
@RequestMapping("/api/medicines")
@CrossOrigin(origins = "*")
public class MedicineController {

    private final MedicineService medicineService;

    public MedicineController(MedicineService medicineService) {
        this.medicineService = medicineService;
    }

    // Add Medicine
    @PostMapping
    public Medicine addMedicine(@RequestBody Medicine medicine) {
        return medicineService.addMedicine(medicine);
    }

    // Get All Medicines
    @GetMapping
    public List<Medicine> getAllMedicines() {
        return medicineService.getAllMedicines();
    }

    // Get Medicine By ID
    @GetMapping("/{id}")
    public Medicine getMedicineById(@PathVariable Integer id) {
        return medicineService.getMedicineById(id);
    }

    // Update Medicine
    @PutMapping("/{id}")
    public Medicine updateMedicine(
            @PathVariable Integer id,
            @RequestBody Medicine medicine) {
        return medicineService.updateMedicine(id, medicine);
    }

    // Delete Medicine
    @DeleteMapping("/{id}")
    public String deleteMedicine(@PathVariable Integer id) {
        medicineService.deleteMedicine(id);
        return "Medicine deleted successfully!";
    }
    // Get Medicine Expiry Alerts
@GetMapping("/expiry-alerts")
public List<Map<String, Object>> getExpiryAlerts() {
    return medicineService.getExpiryAlerts();
}

@GetMapping("/stock-predictions")
public List<Map<String, Object>> getStockPredictions() {
    return medicineService.getStockPredictions();
}
}




package com.medai.backend_springboot.service;

import com.medai.backend_springboot.model.Medicine;
import com.medai.backend_springboot.repository.MedicineRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.ArrayList;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Service
public class MedicineService {

    private final MedicineRepository medicineRepository;

    public MedicineService(MedicineRepository medicineRepository) {
        this.medicineRepository = medicineRepository;
    }

    // ADD MEDICINE
    public Medicine addMedicine(Medicine medicine) {
        return medicineRepository.save(medicine);
    }

    // GET ALL MEDICINES
    public List<Medicine> getAllMedicines() {
        return medicineRepository.findAll();
    }

    // GET MEDICINE BY ID
    public Medicine getMedicineById(Integer id) {
        return medicineRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Medicine not found: " + id));
    }

    // UPDATE MEDICINE
    public Medicine updateMedicine(Integer id, Medicine updatedMedicine) {

        Medicine medicine = getMedicineById(id);

        medicine.setMedicineName(updatedMedicine.getMedicineName());
        medicine.setBatchNumber(updatedMedicine.getBatchNumber());
        medicine.setManufacturingDate(updatedMedicine.getManufacturingDate());
        medicine.setExpiryDate(updatedMedicine.getExpiryDate());
        medicine.setQuantity(updatedMedicine.getQuantity());
        medicine.setMinimumStock(updatedMedicine.getMinimumStock());
        medicine.setSupplierName(updatedMedicine.getSupplierName());

        return medicineRepository.save(medicine);
    }

    // DELETE MEDICINE
    public void deleteMedicine(Integer id) {
        Medicine medicine = getMedicineById(id);
        medicineRepository.delete(medicine);
    }

    // MEDICINE EXPIRY ALERTS
    public List<Map<String, Object>> getExpiryAlerts() {

        List<Medicine> medicines = medicineRepository.findAll();

        List<Map<String, Object>> alerts = new ArrayList<>();

        LocalDate today = LocalDate.now();

        for (Medicine medicine : medicines) {

            if (medicine.getExpiryDate() == null) {
                continue;
            }

            long daysRemaining = ChronoUnit.DAYS.between(
                    today, medicine.getExpiryDate()
            );

            String status;

            if (daysRemaining < 0) {
                status = "EXPIRED";
            } else if (daysRemaining <= 30) {
                status = "EXPIRING SOON";
            } else {
                status = "SAFE";
            }

            Map<String, Object> alert = new HashMap<>();

            alert.put("medicineId", medicine.getMedicineId());
            alert.put("medicineName", medicine.getMedicineName());
            alert.put("batchNumber", medicine.getBatchNumber());
            alert.put("expiryDate", medicine.getExpiryDate());
            alert.put("quantity", medicine.getQuantity());
            alert.put("daysRemaining", daysRemaining);
            alert.put("status", status);

            alerts.add(alert);
        }

        return alerts;
    }

    // MEDICINE STOCK PREDICTION
    public List<Map<String, Object>> getStockPredictions() {

        List<Medicine> medicines = medicineRepository.findAll();

        List<Map<String, Object>> predictions = new ArrayList<>();

        for (Medicine medicine : medicines) {

            int currentStock = medicine.getQuantity() != null
                    ? medicine.getQuantity() : 0;

            int minimumStock = medicine.getMinimumStock() != null
                    ? medicine.getMinimumStock() : 10;

            int recommendedStock = minimumStock * 2;

            int additionalStock = Math.max(
                    0, recommendedStock - currentStock
            );

            String status;

            if (currentStock <= minimumStock) {
                status = "LOW STOCK";
            } else {
                status = "SUFFICIENT STOCK";
            }

            Map<String, Object> result = new HashMap<>();

            result.put("medicineId", medicine.getMedicineId());
            result.put("medicineName", medicine.getMedicineName());
            result.put("currentStock", currentStock);
            result.put("minimumStock", minimumStock);
            result.put("recommendedStock", recommendedStock);
            result.put("additionalStockNeeded", additionalStock);
            result.put("status", status);

            predictions.add(result);
        }

        return predictions;
    }
}

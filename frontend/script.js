
const API_URL = "http://localhost:8080/api/medicines";
const ML_API_URL = "http://localhost:8080/api/ml/predictions";

// STATUS BADGE
function getStatusBadge(status) {
    const value = String(status || "SAFE").toUpperCase();

    if (value.includes("EXPIRED")) {
        return `<span class="status-badge expired-badge">${value}</span>`;
    }

    if (value.includes("LOW") || value.includes("SOON")) {
        return `<span class="status-badge warning-badge">${value}</span>`;
    }

    return `<span class="status-badge safe-badge">${value}</span>`;
}

// LOAD MEDICINES
async function loadMedicines() {
    const table = document.getElementById("medicineTable");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Medicine API failed");
        }

        const medicines = await response.json();

        document.getElementById("totalMedicines").textContent =
            medicines.length;

        table.innerHTML = "";

        if (medicines.length === 0) {
            table.innerHTML =
                `<tr><td colspan="7">No medicines found</td></tr>`;
            return;
        }

        medicines.forEach(medicine => {
            table.innerHTML += `
                <tr>
                    <td>${medicine.id ?? medicine.medicineId ?? "-"}</td>
                    <td>${medicine.medicineName ?? "-"}</td>
                    <td>${medicine.batchNumber ?? "-"}</td>
                    <td>${medicine.quantity ?? 0}</td>
                    <td>${medicine.minimumStock ?? 0}</td>
                    <td>${medicine.expiryDate ?? "-"}</td>
                    <td>
                        <button onclick="updateMedicine(${medicine.id ?? medicine.medicineId})">
                            Edit
                        </button>
                        <button class="delete-button"
                            onclick="deleteMedicine(${medicine.id ?? medicine.medicineId})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Medicine Error:", error);
        table.innerHTML =
            `<tr><td colspan="7">Unable to load medicines</td></tr>`;
    }
}

// LOAD STOCK PREDICTIONS
async function loadStockPredictions() {
    const table = document.getElementById("stockTable");

    try {
        const response = await fetch(`${API_URL}/stock-predictions`);

        if (!response.ok) {
            throw new Error("Stock API failed");
        }

        const data = await response.json();

        const lowStockCount = data.filter(item =>
            String(item.status || "").toUpperCase().includes("LOW")
        ).length;

        document.getElementById("lowStock").textContent = lowStockCount;

        table.innerHTML = "";

        if (data.length === 0) {
            table.innerHTML =
                `<tr><td colspan="5">No stock data available</td></tr>`;
            return;
        }

        data.forEach(item => {
            table.innerHTML += `
                <tr>
                    <td>${item.medicineName ?? "-"}</td>
                    <td>${item.currentStock ?? item.quantity ?? 0}</td>
                    <td>${item.minimumStock ?? 0}</td>
                    <td>${item.requiredStock ?? item.shortage ?? 0}</td>
                    <td>${getStatusBadge(item.status)}</td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Stock Error:", error);
        table.innerHTML =
            `<tr><td colspan="5">Unable to load stock data</td></tr>`;
    }
}

// LOAD EXPIRY ALERTS
async function loadExpiryAlerts() {
    const table = document.getElementById("expiryTable");

    try {
        const response = await fetch(`${API_URL}/expiry-alerts`);

        if (!response.ok) {
            throw new Error("Expiry API failed");
        }

        const data = await response.json();

        const expiringCount = data.filter(item =>
            String(item.status || "").toUpperCase().includes("EXPIRING")
        ).length;

        const expiredCount = data.filter(item =>
            String(item.status || "").toUpperCase().includes("EXPIRED")
        ).length;

        document.getElementById("expiringSoon").textContent = expiringCount;
        document.getElementById("expired").textContent = expiredCount;

        table.innerHTML = "";

        if (data.length === 0) {
            table.innerHTML =
                `<tr><td colspan="5">No expiry alerts</td></tr>`;
            return;
        }

        data.forEach(item => {
            table.innerHTML += `
                <tr>
                    <td>${item.medicineName ?? "-"}</td>
                    <td>${item.batchNumber ?? "-"}</td>
                    <td>${item.expiryDate ?? "-"}</td>
                    <td>${item.daysRemaining ?? "-"}</td>
                    <td>${getStatusBadge(item.status)}</td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Expiry Error:", error);
        table.innerHTML =
            `<tr><td colspan="5">Unable to load expiry alerts</td></tr>`;
    }
}

// LOAD AI PREDICTIONS
async function loadMLPredictions() {
    const table = document.getElementById("mlPredictionTable");

    try {
        const response = await fetch(ML_API_URL);

        if (!response.ok) {
            throw new Error("ML API failed");
        }

        const data = await response.json();

        table.innerHTML = "";

        if (data.length === 0) {
            table.innerHTML =
                `<tr><td colspan="2">No AI predictions available</td></tr>`;
            return;
        }

        data.forEach(item => {
            table.innerHTML += `
                <tr>
                    <td>${item.medicineCategory ?? "-"}</td>
                    <td>${Number(item.predictedSales).toFixed(2)}</td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("AI Prediction Error:", error);
        table.innerHTML =
            `<tr><td colspan="2">Unable to load AI predictions</td></tr>`;
    }
}

// DASHBOARD LOAD
async function loadDashboard() {
    await Promise.all([
        loadMedicines(),
        loadStockPredictions(),
        loadExpiryAlerts(),
        loadMLPredictions()
    ]);
}

// ADD MEDICINE
document.getElementById("medicineForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = document.getElementById("formMessage");

    const manufacturingDate =
        document.getElementById("manufacturingDate").value;

    const expiryDate =
        document.getElementById("expiryDate").value;

    if (expiryDate <= manufacturingDate) {
        message.textContent = "Expiry date must be after manufacturing date";
        message.style.color = "#ff7184";
        return;
    }

    const medicine = {
        medicineName: document.getElementById("medicineName").value,
        batchNumber: document.getElementById("batchNumber").value,
        manufacturingDate: manufacturingDate,
        expiryDate: expiryDate,
        quantity: Number(document.getElementById("quantity").value),
        minimumStock: Number(document.getElementById("minimumStock").value),
        supplierName: document.getElementById("supplierName").value
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(medicine)
        });

        if (!response.ok) {
            throw new Error("Could not add medicine");
        }

        message.textContent = "Medicine added successfully!";
        message.style.color = "#35dfa4";

        this.reset();
        await loadDashboard();

    } catch (error) {
        console.error(error);
        message.textContent = "Error adding medicine";
        message.style.color = "#ff7184";
    }
});

// DELETE MEDICINE
async function deleteMedicine(id) {
    if (!confirm("Are you sure you want to delete this medicine?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Medicine deleted successfully!");
        await loadDashboard();

    } catch (error) {
        console.error(error);
        alert("Unable to delete medicine");
    }
}

// UPDATE MEDICINE QUANTITY
async function updateMedicine(id) {
    const quantity = prompt("Enter new quantity:");

    if (quantity === null || quantity.trim() === "") {
        return;
    }

    if (!Number.isFinite(Number(quantity)) || Number(quantity) < 0) {
        alert("Enter a valid quantity");
        return;
    }

    try {
        const getResponse = await fetch(`${API_URL}/${id}`);

        if (!getResponse.ok) {
            throw new Error("Could not find medicine");
        }

        const medicine = await getResponse.json();

        medicine.quantity = Number(quantity);

        const updateResponse = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(medicine)
        });

        if (!updateResponse.ok) {
            throw new Error("Update failed");
        }

        alert("Medicine updated successfully!");
        await loadDashboard();

    } catch (error) {
        console.error(error);
        alert("Unable to update medicine");
    }
}

// START
document.addEventListener("DOMContentLoaded", loadDashboard);

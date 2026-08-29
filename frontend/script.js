const API = "http://localhost:8080/api/parking";

async function loadSlots() {
    try {
        const response = await fetch(API);
        const slots = await response.json();

        document.getElementById("total").textContent = slots.length;
        document.getElementById("occupied").textContent =
            slots.filter(slot => slot.occupied).length;
        document.getElementById("available").textContent =
            slots.filter(slot => !slot.occupied).length;

        const container = document.getElementById("slots");
        container.innerHTML = "";

        slots.sort((a, b) => a.slotNumber - b.slotNumber);

        slots.forEach(slot => {
            const div = document.createElement("div");
            div.className = "slot " + (slot.occupied ? "occupied" : "available");

            div.innerHTML = `
                <h3>Slot ${slot.slotNumber}</h3>
                <p>Status: ${slot.occupied ? "Occupied" : "Available"}</p>
                ${slot.occupied
                    ? `<p>Vehicle: ${slot.vehicleNumber}</p>
                       <button class="vacate" onclick="vacateSlot(${slot.id})">Vacate</button>`
                    : `<p>Ready for parking</p>`}
            `;

            container.appendChild(div);
        });
    } catch (error) {
        alert("Cannot connect to Java backend. Start Spring Boot first.");
    }
}

async function parkVehicle() {
    const input = document.getElementById("vehicleNumber");
    const vehicleNumber = input.value.trim();

    if (!vehicleNumber) {
        alert("Please enter vehicle number");
        return;
    }

    const response = await fetch(API + "/park", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(vehicleNumber)
    });

    const result = await response.text();

    if (!response.ok) {
        alert(result);
        return;
    }

    input.value = "";
    loadSlots();
}

async function vacateSlot(id) {
    const response = await fetch(`${API}/${id}/vacate`, {
        method: "PUT"
    });

    if (!response.ok) {
        alert("Unable to vacate slot");
        return;
    }

    loadSlots();
}

loadSlots();

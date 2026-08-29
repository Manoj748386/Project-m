const STORAGE_KEY = "parkingSlots";
const DEFAULT_SLOT_COUNT = 12;

function getSlots() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        } catch (error) {
            console.warn("Could not parse saved slots.", error);
        }
    }

    const initialSlots = Array.from({ length: DEFAULT_SLOT_COUNT }, (_, index) => ({
        id: index + 1,
        slotNumber: index + 1,
        occupied: false,
        vehicleNumber: ""
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSlots));
    return initialSlots;
}

function saveSlots(slots) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slots));
}

function renderSlots() {
    const slots = getSlots();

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
}

function parkVehicle() {
    const input = document.getElementById("vehicleNumber");
    const vehicleNumber = input.value.trim();

    if (!vehicleNumber) {
        alert("Please enter vehicle number");
        return;
    }

    const slots = getSlots();
    const slot = slots.find(item => !item.occupied);

    if (!slot) {
        alert("All parking slots are occupied.");
        return;
    }

    slot.occupied = true;
    slot.vehicleNumber = vehicleNumber;
    saveSlots(slots);

    input.value = "";
    renderSlots();
}

function vacateSlot(id) {
    const slots = getSlots();
    const slot = slots.find(item => item.id === id);

    if (!slot) {
        return;
    }

    slot.occupied = false;
    slot.vehicleNumber = "";
    saveSlots(slots);
    renderSlots();
}

renderSlots();

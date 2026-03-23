const STORAGE_KEY = "drivedesk-pms";

const seedData = {
  inventory: [
    { id: crypto.randomUUID(), model: "Creta SX", brand: "Hyundai", year: 2025, price: 1850000, status: "Available" },
    { id: crypto.randomUUID(), model: "City VX", brand: "Honda", year: 2024, price: 1625000, status: "Reserved" },
    { id: crypto.randomUUID(), model: "Scorpio N", brand: "Mahindra", year: 2025, price: 2240000, status: "Sold" }
  ],
  customers: [
    { id: crypto.randomUUID(), name: "Riya Sharma", phone: "+91 98765 11223", interest: "Creta SX", stage: "Follow-up" },
    { id: crypto.randomUUID(), name: "Arjun Patel", phone: "+91 99887 66554", interest: "Scorpio N", stage: "Negotiation" },
    { id: crypto.randomUUID(), name: "Neha Verma", phone: "+91 98111 44556", interest: "City VX", stage: "Converted" }
  ],
  deals: [
    { id: crypto.randomUUID(), customer: "Arjun Patel", vehicle: "Scorpio N", value: 2240000, stage: "Finance Review" },
    { id: crypto.randomUUID(), customer: "Neha Verma", vehicle: "City VX", value: 1625000, stage: "Closed Won" }
  ],
  services: [
    { id: crypto.randomUUID(), vehicle: "DL8CAF1943", advisor: "Karan", job: "Periodic maintenance", status: "In Progress" },
    { id: crypto.randomUUID(), vehicle: "HR26BP8221", advisor: "Meera", job: "Brake inspection", status: "Waiting Parts" }
  ],
  tasks: [
    { id: crypto.randomUUID(), title: "Call pending finance approvals", owner: "Sales Admin", deadline: "2026-03-24", priority: "High" },
    { id: crypto.randomUUID(), title: "Prepare delivery bay for City VX", owner: "Operations", deadline: "2026-03-25", priority: "Medium" },
    { id: crypto.randomUUID(), title: "Reconcile workshop invoices", owner: "Accounts", deadline: "2026-03-27", priority: "Low" }
  ]
};

const loadState = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(seedData);

  try {
    return JSON.parse(saved);
  } catch {
    return structuredClone(seedData);
  }
};

const state = loadState();

const saveState = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);

const metricContainer = document.querySelector("#metrics");
const inventoryBody = document.querySelector("#inventory-body");
const customerList = document.querySelector("#customer-list");
const dealList = document.querySelector("#deal-list");
const serviceList = document.querySelector("#service-list");
const taskBoard = document.querySelector("#task-board");
const taskTemplate = document.querySelector("#task-template");

const metricsConfig = [
  {
    label: "Vehicles in Stock",
    getValue: () => state.inventory.length
  },
  {
    label: "Open Leads",
    getValue: () => state.customers.filter((customer) => customer.stage !== "Converted").length
  },
  {
    label: "Open Service Jobs",
    getValue: () => state.services.filter((job) => job.status !== "Ready for Delivery").length
  },
  {
    label: "Pipeline Value",
    getValue: () => formatCurrency(state.deals.reduce((sum, deal) => sum + Number(deal.value), 0))
  }
];

function renderMetrics() {
  metricContainer.innerHTML = "";

  metricsConfig.forEach((metric) => {
    const card = document.createElement("article");
    card.className = "metric-card";
    card.innerHTML = `<p class="eyebrow">${metric.label}</p><strong>${metric.getValue()}</strong>`;
    metricContainer.appendChild(card);
  });
}

function renderInventory() {
  inventoryBody.innerHTML = "";
  state.inventory.forEach((vehicle) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${vehicle.brand} ${vehicle.model}</td>
      <td>${vehicle.year}</td>
      <td>${formatCurrency(vehicle.price)}</td>
      <td><span class="status-pill">${vehicle.status}</span></td>
    `;
    inventoryBody.appendChild(row);
  });

  document.querySelector("#inventory-count").textContent = `${state.inventory.length} vehicles`;
}

function renderCustomers() {
  customerList.innerHTML = "";
  state.customers.forEach((customer) => {
    const card = document.createElement("article");
    card.className = "info-card";
    card.innerHTML = `
      <div class="detail-row">
        <h3>${customer.name}</h3>
        <span class="status-pill">${customer.stage}</span>
      </div>
      <p class="muted">${customer.phone}</p>
      <p>Interested in <strong>${customer.interest}</strong></p>
    `;
    customerList.appendChild(card);
  });

  document.querySelector("#customer-count").textContent = `${state.customers.length} customers`;
}

function renderDeals() {
  dealList.innerHTML = "";
  state.deals.forEach((deal) => {
    const card = document.createElement("article");
    card.className = "info-card";
    card.innerHTML = `
      <div class="detail-row">
        <h3>${deal.customer}</h3>
        <span class="status-pill">${deal.stage}</span>
      </div>
      <p>${deal.vehicle}</p>
      <p class="muted">${formatCurrency(deal.value)}</p>
    `;
    dealList.appendChild(card);
  });

  document.querySelector("#deal-count").textContent = `${state.deals.length} deals`;
}

function renderServices() {
  serviceList.innerHTML = "";
  state.services.forEach((service) => {
    const card = document.createElement("article");
    card.className = "info-card";
    card.innerHTML = `
      <div class="detail-row">
        <h3>${service.vehicle}</h3>
        <span class="status-pill">${service.status}</span>
      </div>
      <p>${service.job}</p>
      <p class="muted">Advisor: ${service.advisor}</p>
    `;
    serviceList.appendChild(card);
  });

  document.querySelector("#service-count").textContent = `${state.services.length} jobs`;
}

function renderTasks() {
  taskBoard.innerHTML = "";
  state.tasks
    .slice()
    .sort((left, right) => left.deadline.localeCompare(right.deadline))
    .forEach((task) => {
      const node = taskTemplate.content.firstElementChild.cloneNode(true);
      node.querySelector("h3").textContent = task.title;
      node.querySelector(".owner").textContent = `Owner: ${task.owner}`;
      node.querySelector(".deadline").textContent = `Due: ${task.deadline}`;
      const priority = node.querySelector(".priority-pill");
      priority.textContent = task.priority;
      priority.classList.add(`priority-${task.priority.toLowerCase()}`);
      taskBoard.appendChild(node);
    });

  document.querySelector("#task-count").textContent = `${state.tasks.length} tasks`;
}

function renderAll() {
  renderMetrics();
  renderInventory();
  renderCustomers();
  renderDeals();
  renderServices();
  renderTasks();
  saveState();
}

function attachFormHandler(formId, collectionName, mapper) {
  const form = document.querySelector(formId);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    state[collectionName].unshift(mapper(values));
    form.reset();
    renderAll();
  });
}

attachFormHandler("#inventory-form", "inventory", (values) => ({
  id: crypto.randomUUID(),
  model: values.model,
  brand: values.brand,
  year: Number(values.year),
  price: Number(values.price),
  status: values.status
}));

attachFormHandler("#customer-form", "customers", (values) => ({
  id: crypto.randomUUID(),
  name: values.name,
  phone: values.phone,
  interest: values.interest,
  stage: values.stage
}));

attachFormHandler("#deal-form", "deals", (values) => ({
  id: crypto.randomUUID(),
  customer: values.customer,
  vehicle: values.vehicle,
  value: Number(values.value),
  stage: values.stage
}));

attachFormHandler("#service-form", "services", (values) => ({
  id: crypto.randomUUID(),
  vehicle: values.vehicle,
  advisor: values.advisor,
  job: values.job,
  status: values.status
}));

attachFormHandler("#task-form", "tasks", (values) => ({
  id: crypto.randomUUID(),
  title: values.title,
  owner: values.owner,
  deadline: values.deadline,
  priority: values.priority
}));

document.querySelectorAll("[data-scroll-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const element = document.getElementById(button.dataset.scrollTarget);
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

renderAll();

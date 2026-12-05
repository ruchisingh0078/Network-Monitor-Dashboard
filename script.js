
/* =================================
   NETWORK MONITORING SYSTEM
================================= */


/* =================================
   SAMPLE DEVICE DATA
================================= */

let devices = [
    {
        name: "Main Server",
        ip: "192.168.1.1",
        type: "Server",
        status: "Online"
    },
    {
        name: "Office Computer",
        ip: "192.168.1.2",
        type: "Computer",
        status: "Online"
    },
    {
        name: "Network Router",
        ip: "192.168.1.3",
        type: "Router",
        status: "Online"
    },
    {
        name: "Office Printer",
        ip: "192.168.1.4",
        type: "Printer",
        status: "Offline"
    },
    {
        name: "Admin Laptop",
        ip: "192.168.1.5",
        type: "Computer",
        status: "Online"
    }
];


/* =================================
   SAMPLE ALERT DATA
================================= */

let alerts = [
    {
        title: "High CPU Usage",
        message: "Server CPU usage is above normal.",
        time: "Recently",
        type: "warning"
    },
    {
        title: "Device Offline",
        message: "Office Printer is currently offline.",
        time: "Recently",
        type: "danger"
    }
];


/* =================================
   PAGE NAVIGATION
================================= */

const navLinks = document.querySelectorAll(".nav-link");

const pages = document.querySelectorAll(".page-section");

const pageTitle = document.getElementById("pageTitle");


function showPage(pageName) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageName}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    pageTitle.textContent =
        pageName.charAt(0).toUpperCase() + pageName.slice(1);

    document.getElementById("sidebar").classList.remove("show");
}


navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        showPage(this.dataset.page);

    });

});


/* View All button and dashboard shortcuts */

document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", function() {
        showPage(this.dataset.go);
    });

});


/* =================================
   MOBILE SIDEBAR
================================= */

document.getElementById("menuToggle").addEventListener(
    "click",
    function() {

        document.getElementById("sidebar").classList.toggle("show");

    }
);


/* =================================
   DEVICE MONITORING
================================= */

const deviceTable = document.getElementById("deviceTable");

const dashboardDeviceTable =
    document.getElementById("dashboardDeviceTable");


function renderDevices() {

    deviceTable.innerHTML = "";

    dashboardDeviceTable.innerHTML = "";

    devices.forEach((device, index) => {

        const statusClass =
            device.status === "Online" ? "online" : "offline";

        const icon = {
            Server: "bi-hdd-rack",
            Computer: "bi-pc-display",
            Router: "bi-router",
            Printer: "bi-printer",
            Mobile: "bi-phone"
        }[device.type] || "bi-pc-display";


        const row = `
            <tr>
                <td>
                    <i class="bi ${icon} device-icon"></i>
                    <span class="device-name">${escapeHTML(device.name)}</span>
                </td>

                <td>${escapeHTML(device.ip)}</td>

                <td>${escapeHTML(device.type)}</td>

                <td>
                    <span class="status ${statusClass}">
                        ${device.status}
                    </span>
                </td>

                <td>
                    <button class="action-btn" data-remove="${index}">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;

        deviceTable.innerHTML += row;

        if (index < 4) {

            dashboardDeviceTable.innerHTML += `
                <tr>
                    <td>
                        <i class="bi ${icon} device-icon"></i>
                        ${escapeHTML(device.name)}
                    </td>

                    <td>${escapeHTML(device.ip)}</td>

                    <td>${escapeHTML(device.type)}</td>

                    <td>
                        <span class="status ${statusClass}">
                            ${device.status}
                        </span>
                    </td>
                </tr>
            `;
        }

    });

    updateStatistics();

}


function escapeHTML(value) {

    const div = document.createElement("div");

    div.textContent = value;

    return div.innerHTML;

}


/* Remove device */

deviceTable.addEventListener("click", function(event) {

    const button = event.target.closest("[data-remove]");

    if (!button) return;

    const index = Number(button.dataset.remove);

    if (confirm("Are you sure you want to remove this device?")) {

        devices.splice(index, 1);

        renderDevices();

    }

});


/* Search devices */

document.getElementById("deviceSearch").addEventListener(
    "input",
    function() {

        const search = this.value.toLowerCase();

        document.querySelectorAll("#deviceTable tr").forEach(row => {

            row.style.display =
                row.textContent.toLowerCase().includes(search)
                ? ""
                : "none";

        });

    }
);


/* =================================
   ADD NEW DEVICE
================================= */

const deviceModal = new bootstrap.Modal(
    document.getElementById("deviceModal")
);


document.getElementById("addDeviceButton").addEventListener(
    "click",
    function() {

        document.getElementById("deviceForm").reset();

        deviceModal.show();

    }
);


document.getElementById("deviceForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name = document.getElementById("newDeviceName").value.trim();

        const ip = document.getElementById("newDeviceIP").value.trim();

        const type = document.getElementById("newDeviceType").value;


        const duplicate = devices.some(device =>
            device.ip === ip
        );

        if (duplicate) {

            alert("This IP address already exists!");

            return;

        }


        devices.push({

            name: name,

            ip: ip,

            type: type,

            status: "Online"

        });


        renderDevices();

        deviceModal.hide();

        alert("New device added successfully!");

    }
);


/* =================================
   UPDATE STATISTICS
================================= */

function updateStatistics() {

    const total = devices.length;

    const online = devices.filter(
        device => device.status === "Online"
    ).length;

    document.getElementById("totalDevices").textContent = total;

    document.getElementById("onlineDevices").textContent = online;

    document.getElementById("totalAlerts").textContent = alerts.length;

    document.getElementById("alertBadge").textContent = alerts.length;

}


/* =================================
   ALERT MONITORING
================================= */

function renderAlerts() {

    const alertList = document.getElementById("alertList");

    alertList.innerHTML = "";

    alerts.forEach(alert => {

        alertList.innerHTML += `

            <div class="alert-item">

                <div class="alert-icon ${alert.type}">

                    <i class="bi ${
                        alert.type === "danger"
                        ? "bi-exclamation-circle"
                        : "bi-exclamation-triangle"
                    }"></i>

                </div>

                <div>

                    <strong>${escapeHTML(alert.title)}</strong>

                    <p>${escapeHTML(alert.message)}</p>

                    <small>${escapeHTML(alert.time)}</small>

                </div>

            </div>

        `;

    });


    if (alerts.length === 0) {

        alertList.innerHTML = `
            <p class="text-center text-success py-4">
                <i class="bi bi-check-circle"></i>
                No active alerts. Your network looks good!
            </p>
        `;

    }


    document.getElementById("alertTotalLabel").textContent =
        `${alerts.length} Alerts`;

    updateStatistics();

}


/* Clear alerts */

document.getElementById("clearAlerts").addEventListener(
    "click",
    function() {

        alerts = [];

        renderAlerts();

    }
);


/* =================================
   NETWORK TRAFFIC CHART
================================= */

let trafficLabels = [
    "9 AM",
    "10 AM",
    "11 AM",
    "12 PM",
    "1 PM",
    "2 PM",
    "3 PM"
];

let downloadData = [30, 45, 38, 60, 55, 70, 52];

let uploadData = [15, 25, 20, 35, 30, 40, 26];


const chartOptions = {

    responsive: true,

    maintainAspectRatio: false,

    interaction: {
        intersect: false,
        mode: "index"
    },

    plugins: {

        legend: {
            position: "bottom"
        }

    },

    scales: {

        y: {
            beginAtZero: true,
            title: {
                display: true,
                text: "Speed (Mbps)"
            }
        }

    }

};


const chartData = {

    labels: trafficLabels,

    datasets: [

        {
            label: "Download",

            data: downloadData,

            borderColor: "#4285ee",

            backgroundColor: "rgba(66,133,238,0.12)",

            fill: true,

            tension: 0.4

        },

        {
            label: "Upload",

            data: uploadData,

            borderColor: "#20c997",

            backgroundColor: "rgba(32,201,151,0.10)",

            fill: true,

            tension: 0.4

        }

    ]

};


let dashboardChart = null;

let trafficDetailChart = null;


if (typeof Chart !== "undefined") {

    dashboardChart = new Chart(
        document.getElementById("trafficChart"),
        {
            type: "line",
            data: chartData,
            options: chartOptions
        }
    );


    trafficDetailChart = new Chart(
        document.getElementById("trafficDetailChart"),
        {
            type: "line",
            data: {
                labels: [...trafficLabels],
                datasets: [
                    {
                        ...chartData.datasets[0],
                        data: [...downloadData]
                    },
                    {
                        ...chartData.datasets[1],
                        data: [...uploadData]
                    }
                ]
            },
            options: chartOptions
        }
    );

}


/* =================================
   LIVE DEMO MONITORING
================================= */

let liveMonitoring = true;


function updateTraffic() {

    const download = Number((35 + Math.random() * 30).toFixed(1));

    const upload = Number((10 + Math.random() * 20).toFixed(1));

    const total = Number((download + upload).toFixed(1));

    const latencyValue = Math.floor(15 + Math.random() * 35);

    document.getElementById("trafficValue").textContent = total;

    document.getElementById("downloadSpeed").textContent =
        download + " Mbps";

    document.getElementById("uploadSpeed").textContent =
        upload + " Mbps";

    document.getElementById("latency").textContent =
        latencyValue + " ms";


    if (dashboardChart && trafficDetailChart) {

        const now = new Date();

        const label = now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        trafficLabels.push(label);

        downloadData.push(download);

        uploadData.push(upload);


        if (trafficLabels.length > 10) {

            trafficLabels.shift();

            downloadData.shift();

            uploadData.shift();

        }


        dashboardChart.update();

        trafficDetailChart.data.labels = [...trafficLabels];

        trafficDetailChart.data.datasets[0].data = [...downloadData];

        trafficDetailChart.data.datasets[1].data = [...uploadData];

        trafficDetailChart.update();

    }


    /* Update system usage */

    const cpu = Math.floor(20 + Math.random() * 60);

    const memory = Math.floor(40 + Math.random() * 45);

    document.getElementById("cpuValue").textContent = cpu + "%";

    document.getElementById("memoryValue").textContent =
        memory + "%";

    document.getElementById("cpuBar").style.width = cpu + "%";

    document.getElementById("memoryBar").style.width =
        memory + "%";

}


/* Start or stop demo updates */

setInterval(() => {

    if (liveMonitoring) {

        updateTraffic();

    }

}, 3000);


document.getElementById("liveToggle").addEventListener(
    "change",
    function() {

        liveMonitoring = this.checked;

    }
);


/* =================================
   CURRENT DATE
================================= */

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });


/* =================================
   NOTIFICATIONS
================================= */

document.getElementById("notificationButton").addEventListener(
    "click",
    function() {

        showPage("alerts");

    }
);


/* =================================
   SETTINGS
================================= */

document.getElementById("darkToggle").addEventListener(
    "change",
    function() {

        document.body.classList.toggle(
            "dark-mode",
            this.checked
        );

    }
);


document.getElementById("saveSettings").addEventListener(
    "click",
    function() {

        alert("Your settings have been applied!");

    }
);


/* =================================
   INITIALIZE PROJECT
================================= */

renderDevices();

renderAlerts();

updateStatistics();


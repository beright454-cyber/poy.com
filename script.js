// Initial Portfolio Data
const initialData = [
    {
        id: "craftsmanship",
        title: "Industrial Craftsmanship",
        desc: "Expertise in Industrial Sandblasting & Spray Painting. Operating from modern facilities in Poland, focusing on precision finishing.",
        links: []
    },
    {
        id: "ai-dev",
        title: "AI & Web Development",
        desc: "Building automation tools, Google Apps Scripts, and interactive high-fidelity front-end interfaces.",
        links: []
    },
    {
        id: "projects",
        title: "Personal AI Projects",
        desc: "Live Candidate Trackers, Python automation scripts, and custom educational platforms.",
        links: []
    }
];

// Load data
let portfolioData = JSON.parse(localStorage.getItem("subrataPortfolioData")) || initialData;

// Admin Mode State
let isAdmin = false;

// Render Grid
function renderGrid() {
    const grid = document.getElementById("portfolio-grid");
    grid.innerHTML = "";

    portfolioData.forEach((section, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${section.title}</h3>
            <p>${section.desc}</p>
            <div class="btn-group">
                <button class="glow-btn" onclick="openDetails(${index})">View Details</button>
                <button class="glow-btn secondary" onclick="openAddModal(${index})">+ Add Code</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Open View Details
function openDetails(index) {
    const section = portfolioData[index];
    document.getElementById("modal-title").innerText = section.title;
    
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    
    if (section.links.length === 0) {
        body.innerHTML = "<p>No links/code added yet.</p>";
    } else {
        section.links.forEach(item => {
            if (item.content.startsWith("http")) {
                body.innerHTML += `<a href="${item.content}" target="_blank">🔗 ${item.title}</a>`;
            } else {
                body.innerHTML += `<div style="margin-top:10px; border-left:3px solid #00f3ff; padding-left:10px;"><strong>${item.title}</strong><br>${item.content}</div>`;
            }
        });
    }
    
    document.getElementById("details-modal").style.display = "flex";
}

// Open Add Code Modal
function openAddModal(index) {
    document.getElementById("target-section").value = index;
    document.getElementById("add-form").reset();
    document.getElementById("add-modal").style.display = "flex";
}

function closeModal(id) {
    document.getElementById(id).style.display = "none";
}

// Save Code/Link
document.getElementById("add-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const index = document.getElementById("target-section").value;
    const title = document.getElementById("new-title").value;
    const content = document.getElementById("new-code").value;

    portfolioData[index].links.push({ title, content });
    
    // Save locally
    localStorage.setItem("subrataPortfolioData", JSON.stringify(portfolioData));
    
    closeModal("add-modal");
    alert("Saved! Don't forget to export data if you change browsers.");
});


// --- SECRET ADMIN CODE LOGIC ---
const secretCode = "subrata123"; // এইটি আপনার পাসওয়ার্ড। আপনি চাইলে পরিবর্তন করতে পারেন।
let inputSequence = "";

window.addEventListener("keydown", function(e) {
    // ব্যবহারকারীর কিবোর্ড টাইপিং ট্র্যাক করা হচ্ছে
    inputSequence += e.key.toLowerCase();
    
    // সিক্রেট কোডের চেয়ে বড় হয়ে গেলে প্রথম ক্যারেক্টার বাদ দেওয়া হবে
    if (inputSequence.length > secretCode.length) {
        inputSequence = inputSequence.slice(-secretCode.length);
    }
    
    // যদি টাইপ করা কোড মিলে যায়
    if (inputSequence === secretCode) {
        isAdmin = true;
        document.body.classList.add("admin-mode");
        alert("Admin Mode Activated! You can now add codes/links.");
        inputSequence = ""; // রিসেট
    }
});

// Initialize
renderGrid();
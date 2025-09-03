document.body.innerHTML = "";
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background = "#1e3c72";
document.body.style.color = "#333";
document.body.style.minHeight = "100vh";
document.body.style.display = "flex";
document.body.style.flexDirection = "column";

// ===== HEADER =====
const header = document.createElement("header");
header.style.background = "#162447";
header.style.color = "#fff";
header.style.display = "flex";
header.style.justifyContent = "space-between";
header.style.alignItems = "center";
header.style.padding = "15px 30px";
header.style.position = "sticky";
header.style.top = "0";
header.style.zIndex = "10";
document.body.appendChild(header);

const companyName = document.createElement("h1");
companyName.innerText = "ApexPlanet";
companyName.style.margin = "0";
header.appendChild(companyName);

// Dark Mode Toggle Button
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "Dark Mode";
toggleBtn.style.background = "#fff";
toggleBtn.style.color = "#162447";
toggleBtn.style.border = "none";
toggleBtn.style.padding = "8px 15px";
toggleBtn.style.borderRadius = "6px";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.fontWeight = "bold";
header.appendChild(toggleBtn);

// ===== MAIN =====
const main = document.createElement("div");
main.style.flex = "1";
main.style.display = "flex";
main.style.flexDirection = "column";
main.style.alignItems = "center";
main.style.padding = "40px 20px";
document.body.appendChild(main);

// Helper to create sections
function createSection(title, text = "") {
    const section = document.createElement("section");
    section.style.background = "#fff";
    section.style.borderRadius = "12px";
    section.style.padding = "20px";
    section.style.maxWidth = "600px";
    section.style.width = "100%";
    section.style.textAlign = "center";
    section.style.marginBottom = "30px";
    section.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 1s ease";

    const secTitle = document.createElement("h2");
    secTitle.innerText = title;
    secTitle.style.color = "#162447";
    section.appendChild(secTitle);

    if (text) {
        const secText = document.createElement("p");
        secText.innerText = text;
        section.appendChild(secText);
    }
    return section;
}

// About & Contact Sections
const aboutSection = createSection("About Us",
    "We create professional, interactive webpages at ApexPlanet using HTML, CSS, and JavaScript. Our goal is to make learning web development easy and fun for everyone."
);
main.appendChild(aboutSection);

const contactSection = createSection("Contact ApexPlanet");
main.appendChild(contactSection);

// ===== Contact Form =====
const form = document.createElement("form");
form.style.display = "flex";
form.style.flexDirection = "column";
form.style.gap = "12px";
contactSection.appendChild(form);

function createInput(labelText, type, placeholder, id) {
    const wrapper = document.createElement("div");
    wrapper.style.display = "flex";
    wrapper.style.flexDirection = "column";
    const label = document.createElement("label");
    label.innerText = labelText;
    label.setAttribute("for", id);
    label.style.fontWeight = "bold";
    const input = document.createElement("input");
    input.type = type;
    input.id = id;
    input.placeholder = placeholder;
    input.style.padding = "10px";
    input.style.border = "1px solid #ccc";
    input.style.borderRadius = "6px";
    wrapper.appendChild(label);
    wrapper.appendChild(input);
    return { wrapper, input };
}

const nameField = createInput("Full Name", "text", "Enter your name", "name");
const emailField = createInput("Email", "email", "Enter your email", "email");
const subjectField = createInput("Subject", "text", "Enter subject", "subject");
form.appendChild(nameField.wrapper);
form.appendChild(emailField.wrapper);
form.appendChild(subjectField.wrapper);

const msgWrapper = document.createElement("div");
const msgLabel = document.createElement("label");
msgLabel.innerText = "Message";
msgLabel.setAttribute("for", "message");
msgLabel.style.fontWeight = "bold";
const textarea = document.createElement("textarea");
textarea.id = "message";
textarea.placeholder = "Enter your message";
textarea.style.padding = "10px";
textarea.style.border = "1px solid #ccc";
textarea.style.borderRadius = "6px";
textarea.style.height = "80px";
msgWrapper.appendChild(msgLabel);
msgWrapper.appendChild(textarea);
form.appendChild(msgWrapper);

// Character Counter
const charCount = document.createElement("small");
charCount.style.textAlign = "right";
charCount.innerText = "0/200";
msgWrapper.appendChild(charCount);

textarea.addEventListener("input", () => {
    charCount.innerText = `${textarea.value.length}/200`;
    if (textarea.value.length > 200) textarea.value = textarea.value.slice(0, 200);
});

const submitBtn = document.createElement("button");
submitBtn.type = "submit";
submitBtn.innerText = "Send Message";
submitBtn.style.background = "#162447";
submitBtn.style.color = "#fff";
submitBtn.style.padding = "10px";
submitBtn.style.border = "none";
submitBtn.style.borderRadius = "6px";
submitBtn.style.cursor = "pointer";
submitBtn.style.fontWeight = "bold";
form.appendChild(submitBtn);

submitBtn.addEventListener("mouseover", () => submitBtn.style.background = "#1f4068");
submitBtn.addEventListener("mouseout", () => submitBtn.style.background = "#162447");

const successMsg = document.createElement("p");
successMsg.style.color = "green";
successMsg.style.fontWeight = "bold";
successMsg.style.display = "none";
contactSection.appendChild(successMsg);

// ===== Animations on Load =====
setTimeout(() => {
    aboutSection.style.opacity = "1";
    aboutSection.style.transform = "translateY(0)";
    contactSection.style.opacity = "1";
    contactSection.style.transform = "translateY(0)";
}, 300);

// ===== Dark Mode Toggle =====
let isDark = false;
toggleBtn.addEventListener("click", () => {
    isDark = !isDark;
    document.body.style.background = isDark ? "#000" : "#1e3c72";
    document.body.style.color = isDark ? "white" : "#333";
    toggleBtn.innerText = isDark ? "Light Mode" : "Dark Mode";
    [aboutSection, contactSection].forEach(sec => {
        sec.style.background = isDark ? "#222" : "#fff";
        sec.style.color = isDark ? "white" : "#333";
        sec.querySelector("h2").style.color = isDark ? "#4fc3f7" : "#162447";
    });
    [nameField.input, emailField.input, subjectField.input, textarea].forEach(inp => {
        inp.style.background = isDark ? "#333" : "#fff";
        inp.style.color = isDark ? "white" : "#000";
        inp.style.border = isDark ? "1px solid #666" : "1px solid #ccc";
    });
});

// ===== Email Real-Time Validation =====
emailField.input.addEventListener("input", () => {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.input.value)) {
        emailField.input.style.border = "2px solid green";
    } else {
        emailField.input.style.border = "2px solid red";
    }
});

// ===== Scroll-to-Top Button =====
const scrollBtn = document.createElement("button");
scrollBtn.innerText = "↑ Top";
scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.display = "none";
scrollBtn.style.padding = "8px 12px";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.border = "none";
scrollBtn.style.background = "#162447";
scrollBtn.style.color = "#fff";
scrollBtn.style.cursor = "pointer";
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
});
scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Form Submission =====
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    [nameField.input, emailField.input, textarea].forEach(inp => inp.style.border = "1px solid #ccc");
    if (!nameField.input.value) { nameField.input.style.border = "2px solid red"; valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.input.value)) { emailField.input.style.border = "2px solid red"; valid = false; }
    if (!textarea.value) { textarea.style.border = "2px solid red"; valid = false; }
    if (!valid) { alert("Please fill all required fields correctly!"); return; }
    successMsg.innerText = `Thank you ${nameField.input.value}, we have received your message!`;
    successMsg.style.display = "block";
    form.reset();
    charCount.innerText = "0/200";
});

// ===== Label alignment fix =====
document.addEventListener("DOMContentLoaded", () => {
    const messageLabel = document.querySelector("label[for='message']");
    if (messageLabel) {
        messageLabel.style.display = "block";
        messageLabel.style.textAlign = "left";
        messageLabel.style.marginLeft = "0";
        messageLabel.style.fontWeight = "bold";
    }
});

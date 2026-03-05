function showInfo(type) {
    let infoText = document.getElementById("infoText");

    if (type === "about") {
        infoText.textContent = "I am a Computer Engineering student who is learning web development.";
    } 
    else if (type === "course") {
        infoText.textContent = "Course: CPE 408A / CPE22S1";
    } 
    else if (type === "contact") {
        infoText.textContent = "Email: jeiervin@example.com";
    }
}

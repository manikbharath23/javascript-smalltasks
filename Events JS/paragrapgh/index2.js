const textarea = document.getElementById("ch");
const warning = document.getElementById("warning");
const submitbtn=document.getElementById("submitbtn")
textarea.addEventListener("input", () => {
    const textLength = textarea.value.length;

    if (textLength > 200) {
        warning.style.display = "block";
        warning.textContent = `Heavy characters! You exceeded by ${textLength - 200} characters.`;
    } else {
        warning.style.display = "none";
        alert("form submited successfully")
    }
});
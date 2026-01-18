function showOptions() {
    const result = document.getElementById("result");
    const list = document.getElementById("optionsList");
    const choice = document.querySelector('input[name="missed"]:checked').value;

    list.innerHTML = "";
    result.classList.remove("hidden");

    if (choice === "pickup") {
        list.innerHTML = `
            <li>🚌 <b>Government Bus</b> from Home → College</li>
            <li>🚶 Walk to nearest main road and catch a Govt Bus</li>
            <li>📞 Check if <b>College Bus</b> is delayed
            contact driver : 9876543210</li>
        `;
    }

    if (choice === "college") {
        list.innerHTML = `
            <li>🚌 <b>Government Bus</b> from College → Home</li>
            <li>🔄 Use <b>Alternate College Bus</b> (if not departed)</li>
            <li>⏳ Wait for next available Govt Bus</li>
        `;
    }
}

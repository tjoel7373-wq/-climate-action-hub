
document.getElementById("footprintForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const driveKm = parseInt(document.getElementById("driveKm").value) || 0;
    const flights = parseInt(document.getElementById("flights").value);
    const energy = parseInt(document.getElementById("energy").value);
    const renewable = parseInt(document.getElementById("renewable").value);
    const meat = parseInt(document.getElementById("meat").value);
    const shopping = parseInt(document.getElementById("shopping").value);
    const recycle = parseInt(document.getElementById("recycle").value);

    let score = 0;

    score += Math.floor(driveKm / 40);
    score += flights;
    score += energy;
    score += renewable;
    score += meat;
    score += shopping;
    score += recycle;

    let level = "";
    let description = "";
    let improvements = "";

    if (score <= 10) {
        level = "Low Footprint 🌱";
        description = "Your lifestyle currently has a relatively low environmental impact. You already make several sustainable choices that reduce greenhouse gas emissions.";
        improvements = "Continue using renewable energy, reduce unnecessary purchases, and inspire others to adopt eco-friendly habits.";
    } else if (score <= 20) {
        level = "Moderate Footprint ⚠️";
        description = "Your carbon footprint is around the average level for many households. Certain habits like driving, energy use, or shopping contribute significantly to emissions.";
        improvements = "Try reducing car usage, eating less meat, and improving energy efficiency at home.";
    } else {
        level = "High Footprint 🔥";
        description = "Your current lifestyle creates a high level of carbon emissions. Transportation, energy consumption, and consumer habits are likely major contributors.";
        improvements = "Focus on reducing flights, switching to renewable energy, limiting unnecessary purchases, and using public transport more often.";
    }

    document.getElementById("result").innerHTML = `
        <h3>${level}</h3>
        <p><strong>Estimated Score:</strong> ${score}</p>
        <p>${description}</p>
        <h4>How You Can Improve</h4>
        <p>${improvements}</p>
    `;
});

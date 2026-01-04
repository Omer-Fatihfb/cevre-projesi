const MODEL_URL = "model/";

let model;

async function loadModel() {
    const modelURL = MODEL_URL + "model.json";
    const metadataURL = MODEL_URL + "metadata.json";
    model = await tmImage.load(modelURL, metadataURL);
}

loadModel();

document.getElementById("imageUpload").addEventListener("change", function (e) {
    const img = document.getElementById("preview");
    const resultsDiv = document.getElementById("results");
    const file = e.target.files[0];

    img.src = window.URL.createObjectURL(file);
    img.style.display = "block";

    img.onload = async () => {
        const prediction = await model.predict(img);
        resultsDiv.innerHTML = "";

        prediction.forEach(p => {
            let cls = "zararsiz";
            if (p.className.toLowerCase().includes("orta")) cls = "orta";
            if (p.className.toLowerCase().includes("çok")) cls = "cok";

            const percent = Math.round(p.probability * 100);

            resultsDiv.innerHTML += `
                <div class="result-item">
                    <span>${p.className} (%${percent})</span>
                    <div class="bar">
                        <div class="bar-fill ${cls}" style="width:${percent}%"></div>
                    </div>
                </div>
            `;
        });
    };
});

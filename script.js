

const generateButton = document.getElementById("generate-button");
const paletteGenerator = document.querySelector(".palette-generator");


generateButton.addEventListener("click", generatePalette);
paletteGenerator.addEventListener("click", function(e) {
    if(e.target.classList.contains('fa-copy-btn')) {
        const hexValue = e.target.previousElementSibling.textContent;
        navigator.clipboard.writeText(hexValue).then(() => showCopySuccess(e.target)).catch((err) => console.log(err));

    }
});

function generatePalette() {

    generateButton.classList.remove("spinning");
    void generateButton.offsetWidth;
    generateButton.classList.add("spinning");

    const baseHue = Math.floor(Math.random() * 360);
    const schemes = ["analogous", "complementary", "triadic", "monochromatic"];
    const scheme = schemes[Math.floor(Math.random() * schemes.length)];

    const colors = generateHarmoniousColors(baseHue, scheme);

    updatePaletteDisplay(colors);

}

function generateHarmoniousColors(baseHue, scheme) {
    const hues = [];

    if (scheme === "analogous") {
        for (let i = 0; i < 5; i++) {
            hues.push((baseHue + (i - 2) * 20 + 360) % 360);
        }
    } else if (scheme === "complementary") {
        const complement = (baseHue + 180) % 360;
        hues.push(baseHue, baseHue, complement, complement, baseHue);
    } else if (scheme === "triadic") {
        const hueSet = [baseHue, (baseHue + 120) % 360, (baseHue + 240) % 360];
        for (let i = 0; i < 5; i++) {
            hues.push(hueSet[i % hueSet.length]);
        }
    } else {
        for (let i = 0; i < 5; i++) {
            hues.push(baseHue);
        }
    }

    return hues.map((hue, index) => {
        const saturation = scheme === "monochromatic"
            ? 50 + Math.random() * 20
            : 55 + Math.random() * 25;
        const lightness = 25 + (index * (55 / 4));
        return hslToHex(hue, saturation, lightness);
    });
}

function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;

    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));

    const toHex = n => Math.round(f(n) * 255).toString(16).padStart(2, "0");

    return `#${toHex(0)}${toHex(8)}${toHex(4)}`.toUpperCase();
}

function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll(".color-box");
    colorBoxes.forEach((box, index) => {
        const color = colors[index];
        const colorDiv = box.querySelector(".color");
        const hexValue = box.querySelector(".hex-value");

        // update the color
        colorDiv.style.backgroundColor = color;
        //update the text value
        hexValue.textContent = color;
            
        
    });

}

function showCopySuccess(copyButton) {
    copyButton.classList.remove("far", "fa-copy");
    copyButton.classList.add("fas", "fa-check");
    copyButton.style.color = "#48bb78";

    setTimeout(() => {
        copyButton.classList.remove("fas", "fa-check");
        copyButton.classList.add("far", "fa-copy");
        copyButton.style.color = "";
    }, 1500);
}



generatePalette();


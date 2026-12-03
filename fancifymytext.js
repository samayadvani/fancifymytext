// Fancify My Text
// Event handlers for the UI controls in fancifymytext.html

// "Bigger!" button: make the text area's font 24pt
// (This started as: alert("Hello, world!");)
function makeBigger() {
	document.getElementById("userText").style.fontSize = "24pt";
}

// Radio buttons: FancyShmancy = bold, blue, underlined; BoringBetty = normal
function applyStyle() {
	var textArea = document.getElementById("userText");

	if (document.getElementById("fancy").checked) {
		textArea.style.fontWeight = "bold";
		textArea.style.color = "blue";
		textArea.style.textDecoration = "underline";
	} else {
		textArea.style.fontWeight = "normal";
		textArea.style.color = "black";
		textArea.style.textDecoration = "none";
	}
}

// "Moo" button: uppercase the text and add "-Moo" to the last word of each sentence
function moo() {
	var textArea = document.getElementById("userText");
	var str = textArea.value.toUpperCase();

	// Split into sentences on "." -- every piece except the last one
	// was followed by a period, so it ends with a sentence's last word.
	var parts = str.split(".");
	for (var i = 0; i < parts.length - 1; i++) {
		if (parts[i].trim() !== "") {
			parts[i] = parts[i] + "-Moo";
		}
	}

	textArea.value = parts.join(".");
}

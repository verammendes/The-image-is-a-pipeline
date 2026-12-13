/* Margin labels.
   Left: section name, rotated, level with the top of its paragraph.
   Right: source, level with the bottom of its paragraph.
   Load after stirfry.js. */

var gSectionNames = { A: "Epistemology", B: "Circulation", C: "Politics" };

var NIETZSCHE = "On Truth and Lie in an\nExtra-Moral Sense,\nFriedrich Nietzsche, 1873.";
var BAUDRILLARD = "Simulacra and Simulations,\nJean Baudrillard, 1988.";
var STEYERL = "In Defense of the\nPoor Image,\nHito Steyerl, 2009.";
var LORUSSO = "Sketchy Realism,\nSilvio Lorusso, 2025.";
var CRAWFORD = "Eating the Future: The\nMetabolic Logic of AI Slop,\nKate Crawford, 2025.";
var BACKROOM = "The Backroom of Im/possible\nImages, Rosa Menkman, Me\nAndOther Me, 2025.";
var TODO = "School of the Image\nManifesto, Donatella\nDella Ratta, Noura\nTafeche, 2025.";

// Same order as gPool in stirfry.js. PLEASE CHECK against your notes.
var gSources = {
	A: [NIETZSCHE, TODO, TODO, BAUDRILLARD, TODO,
	    LORUSSO /*check*/, LORUSSO /*check*/, BACKROOM /*check*/, BACKROOM /*check*/],
	B: [CRAWFORD, STEYERL, STEYERL, STEYERL, STEYERL,
	    LORUSSO, BACKROOM /*check*/, BACKROOM /*check*/, TODO],
	C: [TODO, TODO, TODO, TODO, TODO, TODO]
};

// Text size stays fixed. Only the line width and margins follow the window.
var gLabelCSS = [
	'.mlabel { position: absolute; white-space: pre; line-height: 1.2; font-size: 13px;',
	'  font-family: "shapiro welter", Helvetica, Arial, sans-serif; }',
	'.mlabel-left { writing-mode: vertical-rl; transform: rotate(180deg); text-align: end; }',
	'@media (min-width: 901px) {',
	'  #container { padding: 5.50vh 0; }',
	'  #maintext { align-self: flex-start; margin: 0 0 0 9.38vw;',
	'    width: min(73.9vw, 90.62vw - 190px);', // never runs into the sources
	'    font-size: 23px; }', // MAIN TEXT SIZE
	'  .mlabel-left { left: 6vw; }',
	'  .mlabel-right { left: min(86vw, 100vw - 170px); }',
	'}',
	'@media (max-width: 900px) { #labels { display: none; } }'
].join("\n");

function drawLabels() {
	var container = document.getElementById("container");
	var layer = document.getElementById("labels");
	if (!layer) {
		var style = document.createElement("style");
		style.textContent = gLabelCSS;
		document.head.appendChild(style);
		layer = document.createElement("div");
		layer.id = "labels";
		container.appendChild(layer);
	}
	layer.innerHTML = "";
	var box = container.getBoundingClientRect();
	var free = 0; // lowest point used by the left labels
	var size = parseFloat(getComputedStyle(document.getElementById("maintext")).fontSize);

	function make(className, text) {
		var el = document.createElement("div");
		el.className = "mlabel " + className;
		el.textContent = text;
		layer.appendChild(el);
		return el;
	}

	for (var i = 0; i < gLength; i++) {
		var r = document.getElementById("j" + i).getBoundingClientRect();
		var section = gSlotSection[i];

		// Section name only once for neighbouring paragraphs of a section.
		if (i === 0 || gSlotSection[i - 1] !== section) {
			var name = make("mlabel-left", gSectionNames[section]);
			var top = Math.max(r.top - box.top + 0.25 * size, free);
			name.style.top = top + "px";
			free = top + name.offsetHeight + 6;
		}

		var source = make("mlabel-right", gSources[section][gPieceOfArt[i]].replace(/\.$/, ""));
		source.style.top = (r.top - box.top + 0.25 * size) + "px";
	}
}

window.addEventListener("load", function () {
	drawLabels();
	// Redraw whenever a paragraph is stirred.
	new MutationObserver(drawLabels).observe(document.getElementById("maintext"),
		{ subtree: true, childList: true, attributes: true });
	window.addEventListener("resize", drawLabels);
	if (document.fonts) {
		document.fonts.ready.then(drawLabels);
		document.fonts.addEventListener("loadingdone", drawLabels);
	}
});

// Make the printed page the same size as the window.
window.addEventListener("beforeprint", function () {
	var page = document.getElementById("printPage");
	if (!page) {
		page = document.createElement("style");
		page.id = "printPage";
		document.head.appendChild(page);
	}
	page.textContent = "@page { size: " + window.innerWidth + "px " +
		window.innerHeight + "px; margin: 0; }";
});

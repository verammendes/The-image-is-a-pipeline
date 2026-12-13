/* A separate sheet used only for printing. Load after labels.js. */

// CHANGE THE PRINTED DESIGN HERE (all in millimetres)
var PRINT = {
	pageW: 297, pageH: 210,   // A4 landscape
	textLeft: 28,             // where the text column starts
	textWidth: 220,           // width of the text column
	textSize: 4.5,            // main text size
	labelSize: 2.2,           // section and source size
	sectionLeft: 17,          // distance of section names from page edge
	sourceLeft: 258           // distance of sources from page edge
};

function buildPrintSheet() {
	var old = document.getElementById("printSheet");
	if (old) old.remove();
	var style = document.getElementById("printStyle") || document.createElement("style");
	style.id = "printStyle";
	var p = PRINT, mm = "mm";
	style.textContent = [
		'#printSheet { display: none; }',
		'@media print {',
		'  @page { size: ' + p.pageW + mm + ' ' + p.pageH + mm + '; margin: 0; }',
		'  body > *:not(#printSheet) { display: none !important; }',
		'  #printSheet { display: flex; flex-direction: column; justify-content: center;',
		'    width: ' + p.pageW + mm + '; height: ' + (p.pageH - 1) + mm + '; overflow: hidden; }',
		'  .prow { position: relative; margin-left: ' + p.textLeft + mm + '; width: ' + p.textWidth + mm + '; }',
		'  .ptext { font-family: "athelas", Georgia, serif; font-size: ' + p.textSize + mm + ';',
		'    line-height: 1.3; text-align: justify; hyphens: auto; -webkit-hyphens: auto; }',
		'  .psection, .psource { position: absolute; top: 1mm; white-space: pre; line-height: 1.2;',
		'    font-family: "shapiro welter", Helvetica, Arial, sans-serif; font-size: ' + p.labelSize + mm + '; }',
		'  .psection { left: ' + (p.sectionLeft - p.textLeft) + mm + '; writing-mode: vertical-rl; transform: rotate(180deg); text-align: end; }',
		'  .psource { left: ' + (p.sourceLeft - p.textLeft) + mm + '; }',
		'}'
	].join("\n");
	document.head.appendChild(style); // last in line, so it wins

	var sheet = document.createElement("div");
	sheet.id = "printSheet";
	var main = document.getElementById("maintext").getBoundingClientRect();

	function add(row, className, text) {
		var el = document.createElement("div");
		el.className = className;
		el.textContent = text;
		row.appendChild(el);
		return el;
	}

	for (var i = 0; i < gLength; i++) {
		var source = document.getElementById("j" + i);
		var r = source.getBoundingClientRect();
		var section = gSlotSection[i];
		var row = document.createElement("div");
		row.className = "prow";

		// Same words, side and width as on screen right now.
		var text = add(row, "ptext", "");
		text.innerHTML = source.innerHTML;
		text.style.marginLeft = (100 * (r.left - main.left) / main.width) + "%";
		text.style.width = (100 * r.width / main.width) + "%";

		if (i === 0 || gSlotSection[i - 1] !== section) add(row, "psection", gSectionNames[section]);
		add(row, "psource", gSources[section][gPieceOfArt[i]].replace(/\.$/, ""));
		sheet.appendChild(row);
	}
	document.body.appendChild(sheet);
}

window.addEventListener("load", buildPrintSheet);
window.addEventListener("beforeprint", buildPrintSheet);

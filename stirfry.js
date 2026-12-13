/*
Stir fry with SECTIONS.

The 5 slots on screen (j0 to j4) follow the fixed pattern A B B C A.
Each slot belongs to one section and only ever shows paragraphs from
that section's pool:

  A = epistemological      (9 paragraphs)
  B = material/circulatory (9 paragraphs)
  C = political/economic   (6 paragraphs)

When the reader moves over a slot, its paragraph is replaced by another
paragraph of the SAME section. A paragraph already visible in another
slot of that section is never chosen, so the two A slots (j0, j4) and
the two B slots (j1, j2) never show the same paragraph at once.
*/

//****************************************************************
// GLOBALS
//****************************************************************

var gSlotSection=["A","B","B","C","A"];
// The structure ABBCA. gSlotSection[x] is the section of slot x
// (the HTML element with id 'j'+x).
var gLength=gSlotSection.length;
// Number of slots on screen.
var gSectionStyles={A:"passage0", B:"passage1", C:"passage2"};
// One CSS class per section (defined in stirfry.css).
var gSlotSide=[];
// Tracks whether each narrower slot (B or C) is on 'align-left' or 'align-right'.
var gPieceOfArt;
// gPieceOfArt[x] is the index, inside the pool of slot x's section,
// of the paragraph currently shown in slot x.
var gLastTouched=null;
// Touchscreen: the slot last stirred, so a finger resting on one slot
// doesn't re-stir it on every touchmove event.
var gCounter=0;
// Used by the "Unstir" button, which steps through the pools in order.

var gPool={
A: [
// excerpts 1, 2, 3, 4, 5, 14, 15, 21, 23
"What then is truth? A mobile army of metaphors, metonyms, and anthropomorphisms – in short, a sum of human relations, which have been enhanced, transposed, and embellished poetically and rhetorically. ",
"Fact and fiction, in English, would be the two things to juxtapose: a fact is true and a fiction is not. But there’s a weird way in which both words refer to similar sorts of words refer to similar sorts of concerns in terms of their origins and etymology: they’re both practices. ",
"There’s an overarching narrative sense to the Enlightenment that makes the discovery of facts appear to be the good story, but there is an interesting slippage to be found there. Sometimes we need a fiction to hold facts together. Maybe we can never actually separate them. Reconstituting the relation between facting and ficting might be our goal. ",
"Abstraction today is no longer that of the map, the double, the mirror or the concept. Simulation is no longer that of a territory, a referential being or a substance. It is the generation by models of a real without origin or reality: a hyperreal. The territory no longer precedes the map, nor survives it. ",
"AI slop is full of revisionist realities, drawing mass attention before the real bombs drop. But in another sense, AI slop isn’t invested in the order of events or even looking like reality. The slop is not the territory: it just smothers it in synthetic goop. It’s flooding the zone with AI shit. ",
"With synthetic images – where, at least for now, it often seems easier to generate a photorealistic cow than an accurate diagram of its anatomy – we encounter an operational incongruity: due to its photorealism, an image that should be understood as a sketch, mockup or rough prototype is instead intuitively perceived as a finished product. ",
"If, as Rob Horning suggests, the truth of an image lies in its use rather than in what it represents, it will take time to shift our mindset in order to see that truth. To do so we will have to detach images from the operational prejudices we’re used to (sketch: little effort, painting: a lot of work). ",
"In order to approach the image today, we do need new conceptual tools. Not just new typologies of images, like the poor image or the invisible image. I think we need a more holistic approach. Maybe not a typology, but a topology of image paradigms. ",
"Every image exists in relation to others: images that precede it, images it answers to, images it contradicts or erases. Every image looks back. Rather than asking whether an image is true or false, we ask: What does it do? What does it connect to? What does it demand from us? "
],
B: [
// excerpts 6, 9, 10, 11, 12, 13, 18, 20, 24
"Metabolic images are visual material made by consuming billions of other images to be broken down and absorbed by AI models via a gargantuan infrastructure that absorbs energy and water, and excretes media, atmospheric carbon, and other pollutants. If we consider all the forms of generative AI, including text, images, code, and video, it is fundamentally metabolic media. ",
"It is a ghost of an image, a preview, a thumbnail, an errant idea, an itinerant image distributed for free, squeezed through slow digital connections, compressed, reproduced, ripped, remixed, as well as copied and pasted into other channels of distribution. ",
"This flattening-out of visual content — the concept-in-becoming of the images — positions them within a general informational turn, within economies of knowledge that tear images and their captions out of context into the swirl of permanent capitalist deterritorialization. ",
"The condition of the images speaks not only of countless transfers and reformattings, but also of the countless people who cared enough about them to convert them over and over again, to add subtitles, reedit, or upload them. ",
"After being kicked out of the protected and often protectionist arena of national culture, discarded from commercial circulation, these works have become travelers in a digital no-man’s land, constantly shifting their resolution and format, speed and media, sometimes even losing names and credits along the way. ",
"Doesn’t photography already break the effort/iconicity positive correlation? With the press of a button and minimal effort, we instantly get a photorealistic, highly “iconic” rendition of a real object. True, but we have to consider all the work that went into building the apparatus that makes the picture possible. ",
"So it’s very important — and I think this is the main point — that the image is never static anymore, even if it appears that way to our eyes. The image can be many things, depending on the lens you choose. As you’ve already shown, the image is infrastructural, shaped by codecs, standards, and platform governance. ",
"But we can also think about it as limited, built from thresholds that decide what appears and what is discarded. As you say, it’s manifold. It’s plural. It can be optical, synthetic, operational, and invisible all at once. We can also consider it as something economic, optimised for speed or for engagement. Besides that, it’s unstable. ",
"While we usually think of images as static objects, they are in fact never completely stable. Processing, use, and semiotics may all affect the life of the image: a photograph may exist as a momentary render, while also becoming evidence, or a symbol, depending on how, where, and by whom it is used or seen. "
],
C: [
// excerpts 7, 8, 16, 17, 19, 22
"The AI slop aesthetic is more than a technical artifact or cultural curiosity. It’s the consumer-facing product of computational capitalism — created by transforming human culture into a standing reserve of data. ",
"This instability creates space for what we might call “post-synthetic” cultural organization: forms of culture operating under different metabolic logics, whether by design or necessity. […] This requires not a nostalgic return to pre-digital cultural forms, but practices adequate to our ecological and social moment. ",
"Digital underground aesthetics makes use of digital technologies and systemic logics such as digital circulation to show us that subversion and resistance is continuously remade. Formally and politically speaking, DIY aesthetics, sampling and remix culture are a necessary part of the history of the meme that have their roots in punk subcultures. ",
"Like poor images, purposefully-poor images disrupt aesthetic normativity. Unlike poor images, they wilfully take their place within digital cultural production when they intentionally foreground their decay. ",
"So instead of asking what the image says, we should ask what it does. What actions does it permit? What worlds does it make? What does it make feel inevitable? […] with governing images, meaning isn’t contested — it’s overwritten. And democracy doesn’t collapse through violence; it dissolves in perfect resolution. ",
"In the age of predictive and speculative media, images not only represent the future, they actively participate in producing it. Renderings of cities, territories, and infrastructures, for example, are used to guide genocidal, political and economic decisions, often by actors distant from the places depicted, reshaping social, environmental, and cultural realities before they even exist. "
]
};

//****************************************************************
// INITIALIZATION
//****************************************************************

window.onload=initialize;

function initialize() {
	// Runs after window has loaded. Initializes program.
	document.body.addEventListener('touchmove',function(e){
      e.preventDefault();
      // This prevents the body scrolling on the iPad as you
      // 'drag' touch.
  });
	gPieceOfArt=[];
	arrange(0);
	// Fills every slot with its starting paragraph (first ones of each pool).
	setBindings();
}; // end of initialize

function setBindings() {
  // Called once. Toward the end of initialize.
  if (isEventSupported("touchmove")) {
    //set up touch handling
    document.body.addEventListener("touchstart", touchInProgress, false);
    document.body.addEventListener("touchmove", touchInProgress, false);
    document.body.addEventListener("touchend", function(){ gLastTouched=null; }, false);
  }
  else {
    // Mouse handling
    for (var i=0; i<gLength; i++) {
      document.getElementById('j' + i).addEventListener("mouseover", cutupMouse, false);
    }
  }
} // end of setBindings

//****************************************************************
// FUNCTIONS
//****************************************************************

function cutupMouse() {
	// This gets called each time the mouseover event occurs over
	// one of the html elements with id such as j0 or j4 etc.
  stirSlot(this, parseInt(this.getAttribute("data-idnum")));
}

function slotsInSection(section) {
	// How many of the slots belong to this section.
  var n=0;
  for (var i=0; i<gLength; i++) {
    if (gSlotSection[i]==section) n++;
  }
  return n;
}

function isShown(section, piece) {
	// True if that piece of that section's pool is currently on screen.
	// Only slots of the same section can show it.
  for (var i=0; i<gLength; i++) {
    if (gSlotSection[i]==section && gPieceOfArt[i]==piece) return true;
  }
  return false;
}

function pickSideForSlot(slot, section) {
	// Narrower columns (sections B and C, i.e., passage1 and passage2)
	// appear on either the left or right side rather than always on the right.
	if (section === "A") return "";
	var side = (Math.random() < 0.5) ? "align-left" : "align-right";
	if (slot > 0 && gSlotSide[slot - 1] && Math.random() < 0.75) {
		side = (gSlotSide[slot - 1] === "align-left") ? "align-right" : "align-left";
	}
	gSlotSide[slot] = side;
	return " " + side;
}

function stirSlot(el, slot) {
	// Replaces the content of the slot with a randomly chosen paragraph
	// from the pool of the slot's OWN section. Candidates are the paragraphs
	// of that section not currently on screen, so the same paragraph
	// never appears twice at once (and the slot always changes).
  var section=gSlotSection[slot];
  var pool=gPool[section];
  var candidates=[];
  for (var t=0; t<pool.length; t++) {
    if (!isShown(section, t)) candidates.push(t);
  }
  if (candidates.length==0) return;
  var pick=candidates[randomInteger(0, candidates.length-1)];
  gPieceOfArt[slot]=pick;
  cutup(el, section, pick);
}

var gIconIndex = 0;

// Replace or add your chosen Noto Sans Egyptian Hieroglyphs and Webdings characters here:
var gHieroChars = ["𓅾", "𓄒", "𓂕", "𓁷", "𓄲", "𓆢", "𓆒", "𓄖", "𓂈", ""]; // Paste any Noto Sans Egyptian Hieroglyphs characters here
var gWebdingsChars = ["¢", "ª", "Á", "Â", "À", "Ê", "Ò", "Þ", "", "#", "Í", ""]; // Paste any Webdings characters here

var gImageIcons = []
	.concat(gHieroChars.map(function(c) { return '<span class="icon-hiero">' + c + '</span>'; }))
	.concat(gWebdingsChars.map(function(c) { return '<span class="icon-webdings">' + c + '</span>'; }));

function replaceImageWords(text) {
	return text.replace(/\bimages?\b/gi, function() {
		var icon = gImageIcons[gIconIndex % gImageIcons.length];
		gIconIndex++;
		return icon;
	});
}

function cutup(el, section, piece) {
	// Puts the paragraph into the element, swaps "image"/"images" with icons, and sets its column width and left/right alignment.
  var slot = parseInt(el.getAttribute("data-idnum"));
  el.innerHTML = replaceImageWords(gPool[section][piece]);
  el.className = gSectionStyles[section] + pickSideForSlot(slot, section);
}

function touchInProgress(e) {
	// Gets called each time the user stirs the text on a touchscreen.
	var touch = e.touches[0];
	var x = touch.pageX;
	var y = touch.pageY;
	var el= document.elementFromPoint(x,y); 
	//el is the topmost element the user is touching.
	if (el) {
    var dataType=el.getAttribute('data-type');
    // Each of the gLength HTML elements with id of j0 to j4 have
    // data-type="t". Tagged inner content must have data-type="c".
    if (dataType) {
    	// Then el is either one of our j0 to j4 elements or
    	// an element inside those.
    	while (dataType != 't') {
    		// This loop ensures that el ends up being one of our
    		// targeted j0 to j4 elements.
    		el=el.parentNode;
    		dataType=el.getAttribute('data-type');
    	}
    	var idnumasstring=el.getAttribute("data-idnum");
	    if (idnumasstring) {
	      var idnum=parseInt(idnumasstring);
	      if (idnum!==gLastTouched) {
	        gLastTouched=idnum;
	        stirSlot(el, idnum);
	      }
	    }

    }
	}
} // end of touchInProgress

function arrange(counter) {
	// Shows an ordered (unstirred) screen. For each section, the slots of
	// that section get consecutive paragraphs of its pool, starting at
	// counter*slotsInSection, wrapping around. counter=0 gives the
	// starting screen; each increment moves on to the next paragraphs.
	// No duplicates, since a pool is never smaller than its number of slots.
  var seen={A:0, B:0, C:0};
  for (var i=0; i<gLength; i++) {
    var section=gSlotSection[i];
    var n=slotsInSection(section);
    var idx=(counter*n + seen[section]) % gPool[section].length;
    seen[section]++;
    gPieceOfArt[i]=idx;
    cutup(document.getElementById("j"+i), section, idx);
  }
}

function order() {
	// Called when the user clicks the "Unstir" button.
	gCounter=(gCounter+1) % gPassages;
	arrange(gCounter);
}
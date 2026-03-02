function makeBigger() {
  alert("Hello, world!");

  document.getElementById("textInput").style.fontSize = "24pt";
}

function toggleFancy() {
  const textArea = document.getElementById("textInput");
  const fancy = document.getElementById("fancyRadio").checked;
  
  if (fancy) {
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } else {
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}

function mooText() {
  const textArea = document.getElementById("textInput");
  let text = textArea.value;
  
  text = text.toUpperCase();

  const sentences = text.split(".");
  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i].trim();

    if (sentence.length === 0) continue;

    const words = sentence.split(/\s+/);
    words[words.length - 1] = words[words.length - 1] + "-MOO";
    sentences[i] = words.join(" ");
  }

  textArea.value = sentences.join(".");
}
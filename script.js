// Ruft die HTML-Elemente ab
const inputText = document.getElementById('input-text');
const outputText = document.getElementById('output-text');
const encodeBtn = document.getElementById('encode-btn');
const decodeBtn = document.getElementById('decode-btn');
const base64EncodeBtn = document.getElementById('base64-encode-btn');
const base64DecodeBtn = document.getElementById('base64-decode-btn');

// Fügt einen Event-Listener zum URL-Kodieren-Button hinzu
encodeBtn.addEventListener('click', () => {
  const originalText = inputText.value;
  const encodedText = encodeURIComponent(originalText);
  outputText.value = encodedText;
});

// Fügt einen Event-Listener zum URL-Dekodieren-Button hinzu
decodeBtn.addEventListener('click', () => {
  const encodedText = inputText.value;
  try {
    const decodedText = decodeURIComponent(encodedText);
    outputText.value = decodedText;
  } catch (e) {
    outputText.value = 'Fehler: Ungültige URL-Kodierung.';
  }
});

// Fügt einen Event-Listener zum Base64-Kodieren-Button hinzu
base64EncodeBtn.addEventListener('click', () => {
  const originalText = inputText.value;
  try {
    const encodedText = btoa(originalText);
    outputText.value = encodedText;
  } catch (e) {
    outputText.value = 'Fehler: Ungültiger Eingabetext für Base64.';
  }
});

// Fügt einen Event-Listener zum Base64-Dekodieren-Button hinzu
base64DecodeBtn.addEventListener('click', () => {
  const encodedText = inputText.value;
  try {
    const decodedText = atob(encodedText);
    outputText.value = decodedText;
  } catch (e) {
    outputText.value = 'Fehler: Ungültige Base64-Kodierung.';
  }
});
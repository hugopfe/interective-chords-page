
const chromaticScale = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];

const intervals = [2, 2, 1, 2, 2, 2, 1];

let paragraphScale = document.getElementById("scale-c");

let scaleText = "";
let currentNoteIndex = 0;

paragraphScale.innerText = getScale("C").toString();

let selectElement = document.querySelector('#note') 

function insertNotesOnSelect (note) {
  let option = document.createElement('option')
  option.value = note
  option.innerText = note
  selectElement.appendChild(option)
}

chromaticScale.forEach((v, i) => {insertNotesOnSelect(v)})

function getScale(tonic) {
  let scale = [];
  let currentNoteIndex = chromaticScale.indexOf(tonic);

  for (let i = 0; i <= 6; i++) {
    scale.push(chromaticScale[currentNoteIndex % chromaticScale.length]);
    currentNoteIndex += intervals[i];

    if (i > 24) {
      break;
    }
  }

  return scale;
}

function getChord(tonic) {
  let scale = getScale(tonic);
  return [scale[0], scale[2], scale[4]];
}

function updateChordTable() {
  let selectedNote = selectElement.value;
  let noteCell = document.querySelectorAll(".cellNote");
  let customChord = getChord(selectedNote);

  noteCell.forEach((v, i) => {
    v.innerText = customChord[i];
  });
}

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const inputArea = document.getElementById("inputArea");

let step = 1;
let evidenceFile = null;

function botMessage(text) {
  chatBox.innerHTML += `<div class="bot">${text}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
}

function userMessage(text) {
  chatBox.innerHTML += `<div class="user">${text}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const text = userInput.value.trim();
  if (text === "") return;

  userMessage(text);
  userInput.value = "";

  handleStep(text);
}

function handleStep(text) {
  switch (step) {
    case 1: // c1
      step++;
      showCategory();
      break;

    case 2: // c2
      step++;
      botMessage("Di mana kejadian terjadi?");
      break;

    case 3: // c3
      step++;
      botMessage("Sejak kapan kejadian tersebut terjadi?");
      break;

    case 4:
      step++;
      botMessage("Apakah pelaku lebih dari satu? (ya / tidak)");
      break;

    case 5:
      step++;
      botMessage("Tolong jelaskan kronologi kejadian!");
      break;

  case 6:
  step++;
  botMessage(
    "Apakah ada bukti berupa gambar (JPG/PNG)? Jika tidak ada, boleh dilewati."
  );

  chatBox.innerHTML += `
    <button class="option-btn" onclick="uploadEvidence()">Upload Bukti</button>
    <button class="option-btn" onclick="skipEvidence()">Lewati</button>
  `;
  break;



    case 7:
      step++;
      askIdentity();
      break;

    case 8:
      if (text.toLowerCase() === "ya") {
        step = 9;
        botMessage("Silakan masukkan nama (boleh nama samaran)");
      } else {
        step = 11;
        botMessage("Tidak apa-apa, laporan anonim tetap akan kami proses.");
        endChat();
      }
      break;

    case 9:
      step++;
      botMessage("Silakan masukkan email aktif");
      break;

    case 10:
      endChat();
      break;
  }
}

function showCategory() {
  botMessage("Silakan pilih jenis aduan:");
  const options = [
    "Kekerasan Fisik",
    "Kekerasan Verbal",
    "Cyber Bullying",
    "Lainnya",
    "Tidak yakin"
  ];

  options.forEach(opt => {
    chatBox.innerHTML += `<button class="option-btn" onclick="selectOption('${opt}')">${opt}</button>`;
  });
}

function selectOption(option) {
  userMessage(option);
  step = 3;
  botMessage("Di mana kejadian terjadi?");
}

function askIdentity() {
  botMessage(
    "Apakah kamu bersedia mencantumkan nama dan email agar laporan bisa ditindaklanjuti?<br>" +
    "<button class='option-btn' onclick=\"selectIdentity('ya')\">Ya, saya bersedia</button>" +
    "<button class='option-btn' onclick=\"selectIdentity('tidak')\">Tidak, saya ingin anonim</button>"
  );
}

function selectIdentity(answer) {
  userMessage(answer);
  handleStep(answer);
}

function endChat() {
  inputArea.style.display = "none";
  botMessage(
    "Terima kasih telah menggunakan layanan aduan ini.<br>" +
    "Laporan Anda akan diproses sesuai prosedur yang berlaku.<br>" +
    "Silakan kembali jika membutuhkan bantuan lebih lanjut."
  );
}
function uploadEvidence() {
  document.getElementById("fileInput").click();
}

document.getElementById("fileInput").addEventListener("change", function () {
  const file = this.files[0];
  if (!file) return;

  const allowedTypes = ["image/jpeg", "image/png"];

  if (!allowedTypes.includes(file.type)) {
    botMessage("Format file tidak didukung. Harap upload JPG atau PNG.");
    return;
  }

  evidenceFile = file;
  userMessage("Bukti diunggah: " + file.name);
  step++;
  askIdentity();
});

function skipEvidence() {
  userMessage("Tidak ada bukti");
  step++;
  askIdentity();
}


// Start chat
botMessage("Halo, kamu tidak sendirian. Aku di sini untuk membantu. Ceritakan apa yang kamu alami.");

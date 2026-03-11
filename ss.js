// const buttonCard = document.querySelector(".tambah-card");
// const tugasAnda = document.querySelector(".tugas-anda");
// const br = document.createElement("br");

// const h4 = document.querySelector("h4");

// const formulir = document.querySelector(".formulir");

// buttonCard.addEventListener("click", function () {
//   buttonCard.style.display = "none";

//   // h4.style.display = "none";

//   buatCard();
// });

// function buatCard() {
//   let inputTugas = document.createElement("div");
//   inputTugas.classList.add("tugas-grid");

//   const inputJudul = document.createElement("textarea");
//   inputJudul.placeholder = "Apa Tugas Yang Ingin Anda Kerjakan";
//   inputJudul.classList.add("input-judul");
//   inputJudul.rows = "1";
//   inputJudul.addEventListener("input", function () {
//     this.style.height = "auto";

//     if (inputJudul.value.length > 0) {
//       tambah.disabled = false;
//     }
//     if (inputJudul.value.length === 0) {
//       tambah.disabled = true;
//     }

//     this.style.height = this.scrollHeight + "px";
//   });

//   const inputDeskripsi = document.createElement("textarea");
//   inputDeskripsi.placeholder = "Deskripsi";
//   inputDeskripsi.classList.add("input-deskripsi");
//   inputDeskripsi.rows = "2";
//   inputDeskripsi.addEventListener("input", function () {
//     this.style.height = "auto";

//     this.style.height = this.scrollHeight + "px";
//   });

//   const menampungButton = document.createElement("div");
//   menampungButton.classList.add("menampung-button");

//   const tambah = document.createElement("button");
//   tambah.classList.add("tambahkan");
//   tambah.innerHTML = "Tambahkan";
//   tambah.disabled = true;

//   let cardValue = document.createElement("div");
//   cardValue.classList.add("card-value");

//   cardValue.addEventListener("click", function () {
//     const tampungInput = document.createElement("div");
//     tampungInput.classList = "input-baru";

//     const newInputJudul = document.createElement("textarea");
//     newInputJudul.classList = "input-tugas";
//     newInputJudul.value = text.textContent;
//     newInputJudul.placeholder = "Apa Yang Ingin Anda Kerjakan";
//     newInputJudul.rows = 1;

//     newInputJudul.addEventListener("input", function () {
//       this.style.height = "auto";

//       if (newInputJudul.value.length > 0) {
//         submit.disabled = false;
//       }
//       if (newInputJudul.value.length === 0) {
//         submit.disabled = true;
//       }

//       this.style.height = this.scrollHeight + "px";
//     });

//     tampungInput.appendChild(newInputJudul);
//     tampungInput.appendChild(inputDeskripsi);

//     const tampungbutton = document.createElement("div");
//     tampungbutton.classList = "menampung-button";

//     const cancel = document.createElement("button");
//     cancel.classList = "cancel";
//     cancel.innerHTML = "Cancel";
//     cancel.addEventListener("click", function () {
//       tugasAnda.removeChild(tampungInput);
//       cardValue.style.display = "flex";
//     });

//     const submit = document.createElement("button");
//     submit.classList = "tambahkan";
//     submit.innerHTML = "Submit";
//     submit.disabled = true;

//     submit.addEventListener("click", function () {
//       tugasAnda.removeChild(tampungInput);
//       cardValue.style.display = "flex";
//       if (newInputJudul != newInputJudul.defaultValue) {
//         text.innerHTML = newInputJudul.value;
//         cardValue.appendChild(text);

//         // console.log("Hello World");
//       }
//     });

//     if (text.textContent.length > 0) {
//       submit.disabled = false;
//     }
//     tampungbutton.appendChild(cancel);
//     tampungbutton.appendChild(submit);

//     tampungInput.appendChild(tampungbutton);

//     tugasAnda.appendChild(tampungInput);
//     cardValue.style.display = "none";
//   }); //

//   const button = document.createElement("input");
//   button.type = "checkbox";
//   button.classList = "user-select";

//   const text = document.createElement("h4");
//   text.classList = "input-judul-value";

//   tambah.addEventListener("click", function () {
//     cardValue.appendChild(button);

//     text.innerHTML = inputJudul.value;
//     cardValue.appendChild(text);

//     tugasAnda.appendChild(cardValue);
//     inputTugas.parentNode.removeChild(inputTugas);
//     buttonCard.style.display = "inline-block";
//     // h4.style.display = "inline-block";
//   });

//   const cancel = document.createElement("button");
//   cancel.classList = "cancel";
//   cancel.innerHTML = "Cancel";
//   cancel.addEventListener("click", function () {
//     inputTugas.parentNode.removeChild(inputTugas);
//     buttonCard.style.display = "inline-block";
//     h4.display = "";
//   });

//   menampungButton.appendChild(cancel);
//   menampungButton.appendChild(tambah);

//   inputTugas.appendChild(inputJudul);
//   inputTugas.appendChild(inputDeskripsi);

//   inputTugas.appendChild(menampungButton);

//   formulir.appendChild(inputTugas);
// }

const DOM = {
  buttonCard: document.querySelector(".tambah-card"),
  tugasAnda: document.querySelector(".tugas-anda"),
  container: document.querySelector(".container"),
};

// ============================================
// 2. UTILITY FUNCTIONS - Fungsi helper
// ============================================
const Utils = {
  // Toggle visibility dengan class
  hide: (element) => {
    element.classList.add("hidden");
    element.setAttribute("aria-hidden", "true");
  },

  show: (element) => {
    element.classList.remove("hidden");
    element.setAttribute("aria-hidden", "false");
  },

  // Create textarea dengan konfigurasi
  createTextArea: (placeholder, className, rows = 1, value = "") => {
    const textarea = document.createElement("textarea");
    textarea.placeholder = placeholder;
    textarea.classList.add(className);
    textarea.rows = rows;
    textarea.value = value;
    return textarea;
  },

  // Create button dengan konfigurasi
  createButton: (text, className, disabled = false) => {
    const button = document.createElement("button");
    button.textContent = text;
    button.classList.add(className);
    button.disabled = disabled;
    return button;
  },

  // Validasi input
  validateInput: (judul, deskripsi) => {
    return judul.trim().length > 0 && deskripsi.trim().length > 0;
  },

  // Auto resize validation
  autoResize: (textarea1, textarea2, submitButton) => {
    if (submitButton) {
      submitButton.disabled = !Utils.validateInput(
        textarea1.value,
        textarea2.value,
      );
    }
  },
};

// ============================================
// 3. CARD MANAGER - Handle semua operasi card
// ============================================
const CardManager = {
  // Buat card baru
  create: () => {
    Utils.hide(DOM.buttonCard);

    const formulir = CardManager.createForm();
    DOM.container.appendChild(formulir);
  },

  // Buat form untuk tambah/edit
  createForm: (existingData = null) => {
    const formulir = document.createElement("div");
    formulir.classList.add("formulir");

    const inputJudul = Utils.createTextArea(
      "Apa Tugas Yang Ingin Anda Kerjakan",
      "input-judul",
      1,
      existingData?.judul || "",
    );

    const inputDeskripsi = Utils.createTextArea(
      "Deskripsi",
      "input-deskripsi",
      8,
      existingData?.deskripsi || "",
    );

    const buttons = CardManager.createFormButtons(
      formulir,
      inputJudul,
      inputDeskripsi,
      existingData?.cardElement,
    );

    // Setup auto-resize
    const setupAutoResize = () => {
      const submitBtn = formulir.querySelector(".tambahkan");
      Utils.autoResize(inputJudul, inputDeskripsi, submitBtn);
    };

    inputJudul.addEventListener("input", setupAutoResize);
    inputDeskripsi.addEventListener("input", setupAutoResize);

    // Append elements
    formulir.appendChild(inputJudul);
    formulir.appendChild(inputDeskripsi);
    formulir.appendChild(buttons);

    return formulir;
  },

  // Buat tombol-tombol form
  createFormButtons: (form, judulInput, deskInput, cardElement = null) => {
    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("menampung-button");

    const isEdit = cardElement !== null;

    // Cancel button
    const cancelBtn = Utils.createButton("Cancel", "cancel");
    cancelBtn.addEventListener("click", () => {
      form.remove();
      if (!isEdit) {
        Utils.show(DOM.buttonCard);
      } else {
        Utils.show(cardElement);
      }
    });
    buttonContainer.appendChild(cancelBtn);

    // Add/Edit button
    const actionBtn = Utils.createButton(
      isEdit ? "Submit" : "Tambahkan",
      "tambahkan",
      true, // disabled by default
    );

    actionBtn.addEventListener("click", () => {
      if (isEdit) {
        CardManager.updateCard(cardElement, judulInput.value, deskInput.value);
        form.remove();
        Utils.show(cardElement);
      } else {
        CardManager.saveCard(judulInput.value, deskInput.value);
        form.remove();
        Utils.show(DOM.buttonCard);
      }
    });

    buttonContainer.appendChild(actionBtn);

    // Delete button (hanya untuk edit mode)
    if (isEdit) {
      const deleteBtn = Utils.createButton("Delete", "hapus");
      deleteBtn.addEventListener("click", () => {
        cardElement.remove();
        form.remove();
      });
      buttonContainer.insertBefore(deleteBtn, cancelBtn);
    }

    return buttonContainer;
  },

  // Simpan card baru
  saveCard: (judul, deskripsi) => {
    const cardValue = document.createElement("div");
    cardValue.classList.add("card-value");

    const text = document.createElement("h4");
    text.classList.add("input-judul-value");
    text.textContent = judul;

    const textDes = document.createElement("p");
    textDes.classList.add("input-deskripsi-value");
    textDes.textContent = deskripsi;

    cardValue.appendChild(text);
    cardValue.appendChild(textDes);

    DOM.tugasAnda.appendChild(cardValue);
  },

  // Update card yang sudah ada
  updateCard: (cardElement, newJudul, newDeskripsi) => {
    const judulEl = cardElement.querySelector(".input-judul-value");
    const deskEl = cardElement.querySelector(".input-deskripsi-value");

    if (newJudul.trim()) judulEl.textContent = newJudul;
    if (newDeskripsi.trim()) deskEl.textContent = newDeskripsi;
  },

  // Edit card yang sudah ada
  edit: (cardElement) => {
    const judulEl = cardElement.querySelector(".input-judul-value");
    const deskEl = cardElement.querySelector(".input-deskripsi-value");

    const existingData = {
      judul: judulEl.textContent,
      deskripsi: deskEl.textContent,
      cardElement: cardElement,
    };

    Utils.hide(cardElement);
    const form = CardManager.createForm(existingData);
    DOM.container.appendChild(form);
  },
};

// ============================================
// 4. EVENT HANDLERS
// ============================================
function initEventListeners() {
  // Tombol tambah card
  DOM.buttonCard.addEventListener("click", CardManager.create);

  // Event delegation untuk card yang sudah ada
  DOM.tugasAnda.addEventListener("click", (e) => {
    const cardEdit = e.target.closest(".card-value");
    if (cardEdit) {
      CardManager.edit(cardEdit);
    }
  });
}

// ============================================
// 5. CSS (Tambahkan di file CSS Anda)
// ============================================
/*
.hidden {
  display: none !important;
}

.formulir, .card-value {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-out {
  opacity: 0;
  transform: scale(0.95);
}

.fade-in {
  opacity: 1;
  transform: scale(1);
}
*/

// ============================================
// 6. INITIALIZE
// ============================================
document.addEventListener("DOMContentLoaded", initEventListeners);

const buttonCard = document.querySelector(".tambah-card");
const yourTask = document.querySelector(".tugas-anda");
const container = document.querySelector(".container");

buttonCard.addEventListener("click", function () {
  buttonCard.style.display = "none";

  buatCard();
});

function autoResize(textarea, textareaDes) {
  const submitButton = document.querySelector(".tambahkan");
  // if (textarea.value.length > 0 && textareaDes.value.length > 0) {
  //   submitButton.disabled = false;
  // }
  // if (textarea.value.length === 0 || textareaDes.value.length === 0) {
  //   submitButton.disabled = true;
  // }
  submitButton.disabled = !(textarea.value.trim() && textareaDes.value.trim());
}

function buatCard() {
  const form = document.createElement("div");
  form.classList.add("formulir");
  form.style.display = "inline-block";
  const accommodatebutton = document.createElement("div");
  accommodatebutton.classList.add("menampung-button");

  const inputTugas = document.createElement("div");
  inputTugas.classList.add("tugas-grid");

  const inputJudul = document.createElement("textarea");
  inputJudul.placeholder = "Apa Tugas Yang Ingin Anda Kerjakan";
  inputJudul.classList.add("input-judul");
  inputJudul.rows = "1";

  const inputDeskripsi = document.createElement("textarea");
  inputDeskripsi.placeholder = "Deskripsi";
  inputDeskripsi.classList.add("input-deskripsi");
  inputDeskripsi.rows = "8";

  const tambah = document.createElement("button");
  tambah.classList.add("tambahkan");
  tambah.textContent = "Tambahkan";
  tambah.disabled = true;

  const cancel = document.createElement("button");
  cancel.classList.add("cancel");
  cancel.textContent = "Cancel";

  const cardValue = document.createElement("div");
  cardValue.classList.add("card-value");

  const text = document.createElement("h4");
  text.classList.add("input-judul-value");

  const textdes = document.createElement("p");
  textdes.classList.add("input-deskripsi-value");

  // inputJudul, inputDeskripsi
  inputJudul.addEventListener("input", function () {
    autoResize(this, inputDeskripsi);
  });

  inputDeskripsi.addEventListener("input", function () {
    autoResize(inputJudul, this);
  });

  cancel.addEventListener("click", function () {
    form.remove();

    buttonCard.style.display = "block";
  });

  tambah.addEventListener("click", function () {
    text.textContent = inputJudul.value;
    cardValue.appendChild(text);

    textdes.textContent = inputDeskripsi.value;
    cardValue.appendChild(textdes);

    yourTask.appendChild(cardValue);
    form.remove();
    buttonCard.style.display = "block";
    // h4.style.display = "inline-block";
  });

  accommodatebutton.appendChild(cancel);
  accommodatebutton.appendChild(tambah);

  form.appendChild(inputJudul);
  form.appendChild(inputDeskripsi);

  form.appendChild(accommodatebutton);
  container.appendChild(form);
}

yourTask.addEventListener("click", function (e) {
  const cardEdit = e.target.closest(".card-value");
  if (!cardEdit) {
    return;
  }

  const newText = cardEdit.querySelector(".input-judul-value");

  const newDes = cardEdit.querySelector(".input-deskripsi-value");

  const newInputJudul = document.createElement("textarea");
  newInputJudul.classList.add("input-judul");
  newInputJudul.placeholder = "Apa Tugas Yang Ingin Anda Kerjakan";
  newInputJudul.rows = "1";
  newInputJudul.value = newText.textContent;

  const newInputDeskripsi = document.createElement("textarea");
  newInputDeskripsi.classList.add("input-deskripsi");
  newInputDeskripsi.placeholder = "Deskripsi";
  newInputDeskripsi.rows = "8";
  newInputDeskripsi.value = newDes.textContent;

  newInputJudul.addEventListener("input", function () {
    autoResize(this, newInputDeskripsi);
  });

  newInputDeskripsi.addEventListener("input", function () {
    autoResize(newInputJudul, this);
  });

  const tampungInput = document.createElement("div");
  tampungInput.classList.add("input-baru");

  cardEdit.appendChild(tampungInput);

  const tampungbutton = document.createElement("div");
  tampungbutton.classList.add("menampung-button");

  const hapus = document.createElement("button");
  hapus.classList.add("hapus");
  hapus.innerHTML = "Delete";
  hapus.addEventListener("click", function () {
    cardEdit.remove();
    tampungInput.remove();
  });

  const cancel = document.createElement("button");
  cancel.classList.add("cancel");
  cancel.innerHTML = "Cancel";
  cancel.addEventListener("click", function () {
    tampungInput.remove();
    cardEdit.style.display = "flex";
  });

  const submit = document.createElement("button");
  submit.classList.add("tambahkan");
  submit.innerHTML = "Submit";
  submit.disabled = true;
  submit.addEventListener("click", function () {
    tampungInput.remove();
    cardEdit.style.display = "flex";
    if (newInputJudul.value != newInputJudul.defaultValue) {
      newText.innerHTML = newInputJudul.value;
    }
    if (newInputDeskripsi.value != newInputDeskripsi.defaultValue) {
      newDes.innerHTML = newInputDeskripsi.value;
    }
  });

  if (newText.textContent.length > 0) {
    submit.disabled = false;
  }
  tampungInput.appendChild(newInputJudul);
  tampungInput.appendChild(newInputDeskripsi);
  tampungbutton.appendChild(hapus);
  tampungbutton.appendChild(cancel);
  tampungbutton.appendChild(submit);
  tampungInput.appendChild(tampungbutton);
  yourTask.appendChild(tampungInput);
  cardEdit.style.display = "none";
});

const form = document.getElementById("registrationForm");
const namaInput = document.getElementById("nama");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const successMessage = document.getElementById("successMessage");

// Fungsi validasi nama
function validateNama() {
  const nama = namaInput.value.trim();
  const namaError = document.getElementById("namaError");

  if (nama.length < 3) {
    namaInput.classList.add("invalid");
    namaError.classList.add("show");
    return false;
  } else {
    namaInput.classList.remove("invalid");
    namaError.classList.remove("show");
    return true;
  }
}

// Fungsi validasi email
function validateEmail() {
  const email = emailInput.value.trim();
  const emailError = document.getElementById("emailError");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    emailInput.classList.add("invalid");
    emailError.classList.add("show");
    return false;
  } else {
    emailInput.classList.remove("invalid");
    emailError.classList.remove("show");
    return true;
  }
}

// Fungsi validasi password
function validatePassword() {
  const password = passwordInput.value;
  const passwordError = document.getElementById("passwordError");

  if (password.length < 6) {
    passwordInput.classList.add("invalid");
    passwordError.classList.add("show");
    return false;
  } else {
    passwordInput.classList.remove("invalid");
    passwordError.classList.remove("show");
    return true;
  }
}

// Event listener untuk validasi real-time
namaInput.addEventListener("blur", validateNama);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);

// Handle form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isNamaValid = validateNama();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (isNamaValid && isEmailValid && isPasswordValid) {
    // Simpan data (dalam contoh ini hanya ditampilkan di console)
    const formData = {
      nama: namaInput.value,
      email: emailInput.value,
      password: passwordInput.value,
    };

    console.log("Data Registrasi:", formData);

    // Tampilkan pesan sukses
    successMessage.classList.add("show");

    // Reset form
    form.reset();

    // Sembunyikan pesan sukses setelah 3 detik
    setTimeout(function () {
      successMessage.classList.remove("show");
    }, 3000);
  }
});

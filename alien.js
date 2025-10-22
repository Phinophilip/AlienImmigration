document.getElementById("alienForm").addEventListener("input", validateField);
document.getElementById("alienForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Alien Registered Successfully!");
});

function validateField(e) {
  const field = e.target;
  const error = field.nextElementSibling;

  switch (field.id) {
    case "planetName":
      const planetRegex = /^(?=.*[aeiouAEIOU])(?=.*\d).+$/;
      error.textContent = planetRegex.test(field.value)
        ? ""
        : "Planet name must contain at least one vowel and one digit.";
      break;

    case "antennaCount":
      const count = parseInt(field.value);
      error.textContent =
        !isNaN(count) && count % 2 === 0
          ? ""
          : "Antenna count must be an even number.";
      break;

    case "alienId":
      const idRegex = /^ZOR-[A-Z]{2}_\d{4}@UFO$/;
      error.textContent = idRegex.test(field.value)
        ? ""
        : "Alien ID format: ZOR-XY_9999@UFO";
      break;

    case "phrase":
      const emojiOrPunct = /[!@#$%^&*(),.?":{}|<>;'\[\]🙂😂😎🤖👽💫🚀✨]/;
      error.textContent = emojiOrPunct.test(field.value)
        ? ""
        : "Must contain at least one emoji or punctuation symbol.";
      break;

    case "landingDate":
      const today = new Date();
      const inputDate = new Date(field.value);
      error.textContent =
        inputDate >= today.setHours(0, 0, 0, 0)
          ? ""
          : "Landing date cannot be in the past.";
      break;

    default:
      break;
  }
}

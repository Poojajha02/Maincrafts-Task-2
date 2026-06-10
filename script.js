function validateForm() {
  // Get references to the form fields
  var nameField = document.forms["contactForm"]["name"].value;
  var emailField = document.forms["contactForm"]["email"].value;

  // Check if Name or Email is empty
  if (nameField === "" || emailField === "") {
    alert("Name and Email must be filled out!");
    return false; // Prevent form submission
  }

  // If valid, allow submission
  return true;
}

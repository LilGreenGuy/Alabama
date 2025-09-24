button.addEventListener("click", () => {
	if (!inputs.email.value) {
		alert("Please enter your email!");
	} else if (inputs.email.value !== inputs.emailVerified.value) {
		alert("Your emails do not match!");
	}
});

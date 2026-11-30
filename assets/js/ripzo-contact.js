// Ripzo Media contact form - Web3Forms backend.
// Replaces the theme's built-in handler, which posts to mail.php
// (PHP cannot run on GitHub Pages, so every submission failed).
// Submissions are delivered to the ripzomedia@gmail.com inbox.
$(function () {
	var $form = $("#tt-contact-form");
	if (!$form.length) return;

	$form.off("submit");

	$form.on("submit", function (e) {
		e.preventDefault();

		var $inner = $(".tt-cfm-inner");

		// The message box is hidden until the form has this class (theme CSS).
		$form.addClass("cfm-submitted");
		$inner.empty().html('<span class="tt-cfm-sending">Sending your message...</span>');

		// Form-encoded body = a "simple request", so no CORS preflight.
		var payload = new URLSearchParams({
			access_key: "35c29db6-6e02-4034-85ad-aacd73ea18ca",
			subject: "New enquiry from ripzomedia.com",
			from_name: "Ripzo Media Website",
			name: $("#sender-name").val(),
			email: $("#sender-email").val(),
			"Enquiry type": $("#sender-option").val(),
			message: $("#sender-message").val(),
			botcheck: ""
		});

		fetch("https://api.web3forms.com/submit", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" },
			body: payload
		})
		.then(function (r) { return r.json(); })
		.then(function (data) {
			$form.addClass("cfm-submitted");
			$inner.empty();
			if (data.success) {
				$inner.html('<span class="tt-cfm-success">Thank you - your message has been sent. You will receive a personal reply within one business day.</span>');
				$form.trigger("reset");
				$(".tt-form-group").removeClass("tt-fg-typing");
			} else {
				$inner.html('<span class="tt-cfm-error">Something went wrong. Please email us directly at hello@ripzomedia.com.</span>');
			}
		})
		.catch(function () {
			$form.addClass("cfm-submitted");
			$inner.empty().html('<span class="tt-cfm-error">An error occurred. Please try again, or email hello@ripzomedia.com directly.</span>');
		});
	});

	// Message close button (the theme binds its own only after a submit attempt).
	$(document).on("click", ".tt-cfm-close", function () {
		var $inner = $(".tt-cfm-inner");
		if ($inner.find("span").length) {
			$inner.find("span").remove();
			$("#tt-contact-form").removeClass("cfm-submitted");
		}
	});
});

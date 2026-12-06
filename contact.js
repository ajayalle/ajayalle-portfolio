
  // Contact form: sends messages to Ajay's inbox through FormSubmit.
  (() => {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    const submitButton = document.getElementById("contactSubmit");
    const formStatus = document.getElementById("formStatus");
    const originalButtonHTML = submitButton.innerHTML;

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      submitButton.disabled = true;
      submitButton.textContent = "SENDING...";
      formStatus.textContent = "";

      try {
        // FormSubmit's AJAX endpoint expects FormData (not a JSON string).
        const formData = new FormData(contactForm);
        formData.set("_subject", "New Portfolio Message — AJAY.DEV");
        formData.set("_replyto", document.getElementById("cemail").value.trim());
        
        // Record submission time in Indian Standard Time
        const submittedAtIST = new Date().toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          dateStyle: "medium",
          timeStyle: "short"
        });

        formData.set("submitted_at_ist", submittedAtIST);

        const response = await fetch("https://formsubmit.co/ajax/ajaychandrashekharalle@gmail.com", {
          method: "POST",
          headers: {
            "Accept": "application/json"
          },
          body: formData
        });

        const responseText = await response.text();
        let result = {};

        try {
          result = responseText ? JSON.parse(responseText) : {};
        } catch {
          throw new Error("The email service returned an unreadable response. Please try again.");
        }

        const success = result.success === true || result.success === "true";

        if (!response.ok || !success) {
          throw new Error(result.message || "The email service could not accept the message. Check FormSubmit activation and try again.");
        }

        formStatus.textContent = "Thank you! Your message has been sent.";
        contactForm.reset();
        submitButton.textContent = "MESSAGE SENT";
      } catch (error) {
        console.error("Contact form error:", error);
        formStatus.textContent = error.message || "Message not sent. Please try again or email ajaychandrashekharalle@gmail.com directly.";
        submitButton.innerHTML = originalButtonHTML;
      } finally {
        submitButton.disabled = false;
      }
    });
  })();

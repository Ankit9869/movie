(() => {
  "use strict";

  const state = {
    mode: "signin", // "signin" | "signup"
    isSubmitting: false,
    toastTimer: null,
  };

  // DOM References
  const memberPass = document.getElementById("memberPass");
  const passHolderName = document.getElementById("passHolderName");
  const passStatusBadge = document.getElementById("passStatusBadge");

  const authView = document.getElementById("authView");
  const resetView = document.getElementById("resetView");
  const successView = document.getElementById("successView");

  const authTitle = document.getElementById("authTitle");
  const authSubtitle = document.getElementById("authSubtitle");

  const tabSignIn = document.getElementById("tabSignIn");
  const tabSignUp = document.getElementById("tabSignUp");
  const signInForm = document.getElementById("signInForm");
  const signUpForm = document.getElementById("signUpForm");
  const resetForm = document.getElementById("resetForm");

  const formBanner = document.getElementById("formBanner");
  const formBannerText = document.getElementById("formBannerText");

  // Sign In Inputs
  const signInEmail = document.getElementById("signInEmail");
  const signInEmailError = document.getElementById("signInEmailError");
  const signInPassword = document.getElementById("signInPassword");
  const signInPasswordError = document.getElementById("signInPasswordError");
  const signInCapsHint = document.getElementById("signInCapsHint");
  const rememberMe = document.getElementById("rememberMe");
  const signInSubmitBtn = document.getElementById("signInSubmitBtn");

  // Sign Up Inputs
  const signUpName = document.getElementById("signUpName");
  const signUpNameError = document.getElementById("signUpNameError");
  const signUpEmail = document.getElementById("signUpEmail");
  const signUpEmailError = document.getElementById("signUpEmailError");
  const signUpPassword = document.getElementById("signUpPassword");
  const signUpPasswordError = document.getElementById("signUpPasswordError");
  const strengthBars = document.getElementById("strengthBars");
  const signUpStrengthLabel = document.getElementById("signUpStrengthLabel");
  const acceptTerms = document.getElementById("acceptTerms");
  const termsError = document.getElementById("termsError");
  const signUpSubmitBtn = document.getElementById("signUpSubmitBtn");

  // Footer & Secondary Views
  const footerPromptText = document.getElementById("footerPromptText");
  const footerSwitchBtn = document.getElementById("footerSwitchBtn");
  const demoBar = document.getElementById("demoBar");
  const fillDemoBtn = document.getElementById("fillDemoBtn");

  const openResetBtn = document.getElementById("openResetBtn");
  const backToAuthBtn = document.getElementById("backToAuthBtn");
  const resetEmailInput = document.getElementById("resetEmailInput");
  const resetEmailError = document.getElementById("resetEmailError");
  const resetSubmitBtn = document.getElementById("resetSubmitBtn");
  const resetConfirmation = document.getElementById("resetConfirmation");
  const resetConfirmationBody = document.getElementById("resetConfirmationBody");

  const passkeyBtn = document.getElementById("passkeyBtn");
  const googleSsoBtn = document.getElementById("googleSsoBtn");
  const appleSsoBtn = document.getElementById("appleSsoBtn");

  const successTitle = document.getElementById("successTitle");
  const successAccountText = document.getElementById("successAccountText");
  const sessionPersistence = document.getElementById("sessionPersistence");
  const continuePortalBtn = document.getElementById("continuePortalBtn");
  const signOutBtn = document.getElementById("signOutBtn");

  const toastRegion = document.getElementById("toastRegion");

  // Helpers
  function showToast(message) {
    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
    }
    toastRegion.textContent = message;
    toastRegion.hidden = false;
    state.toastTimer = window.setTimeout(() => {
      toastRegion.hidden = true;
    }, 3200);
  }

  function setBanner(message) {
    if (!message) {
      formBanner.hidden = true;
      formBannerText.textContent = "";
      return;
    }
    formBannerText.textContent = message;
    formBanner.hidden = false;
  }

  function setFieldError(input, errorEl, message) {
    if (message) {
      if (input) input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      if (input) input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function setButtonLoading(button, isLoading) {
    state.isSubmitting = isLoading;
    button.disabled = isLoading;
    button.classList.toggle("is-loading", isLoading);
  }

  function showView(viewName) {
    authView.hidden = viewName !== "auth";
    resetView.hidden = viewName !== "reset";
    successView.hidden = viewName !== "success";
    setBanner("");
  }

  function syncPassPreview() {
    if (state.mode === "signup") {
      const typed = signUpName.value.trim();
      passHolderName.textContent = typed || "New Member";
      passStatusBadge.textContent = "New Pass";
    } else {
      passHolderName.textContent = "Matinee Member";
      passStatusBadge.textContent = "Member Access";
    }
  }

  function switchAuthMode(mode) {
    state.mode = mode;
    setBanner("");

    const isSignIn = mode === "signin";
    tabSignIn.classList.toggle("is-active", isSignIn);
    tabSignIn.setAttribute("aria-selected", String(isSignIn));
    tabSignUp.classList.toggle("is-active", !isSignIn);
    tabSignUp.setAttribute("aria-selected", String(!isSignIn));

    signInForm.hidden = !isSignIn;
    signUpForm.hidden = isSignIn;
    demoBar.hidden = !isSignIn;

    if (isSignIn) {
      authTitle.textContent = "Welcome back";
      authSubtitle.textContent = "Sign in to access your movie tickets and member passes.";
      footerPromptText.textContent = "New to Matinee?";
      footerSwitchBtn.textContent = "Create an account";
    } else {
      authTitle.textContent = "Create your account";
      authSubtitle.textContent = "Set up a Matinee pass for faster checkout and digital entry.";
      footerPromptText.textContent = "Already have an account?";
      footerSwitchBtn.textContent = "Sign in";
    }

    syncPassPreview();
  }

  // Subtle Tactile Tilt on Member Pass Card
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (memberPass && !prefersReducedMotion.matches) {
    memberPass.addEventListener("mousemove", (event) => {
      const rect = memberPass.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (x * 5).toFixed(2);
      const rotateX = (-y * 5).toFixed(2);
      memberPass.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    memberPass.addEventListener("mouseleave", () => {
      memberPass.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  // Tab & Footer Switch Events
  tabSignIn.addEventListener("click", () => switchAuthMode("signin"));
  tabSignUp.addEventListener("click", () => switchAuthMode("signup"));
  footerSwitchBtn.addEventListener("click", () => {
    switchAuthMode(state.mode === "signin" ? "signup" : "signin");
  });

  // Password Visibility Toggles
  document.querySelectorAll("[data-toggle-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetInput = document.getElementById(btn.dataset.toggleTarget);
      if (!targetInput) return;

      const isHidden = targetInput.type === "password";
      targetInput.type = isHidden ? "text" : "password";
      btn.setAttribute("aria-pressed", String(isHidden));
      btn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");

      const eye = btn.querySelector(".icon-eye");
      const eyeOff = btn.querySelector(".icon-eye-off");
      eye.hidden = isHidden;
      eyeOff.hidden = !isHidden;
    });
  });

  // Caps Lock Warning
  function handleCapsLock(event) {
    if (typeof event.getModifierState !== "function") return;
    signInCapsHint.hidden = !event.getModifierState("CapsLock");
  }

  signInPassword.addEventListener("keydown", handleCapsLock);
  signInPassword.addEventListener("keyup", handleCapsLock);
  signInPassword.addEventListener("blur", () => {
    signInCapsHint.hidden = true;
  });

  // Sign In Validation
  function validateSignInEmail() {
    const val = signInEmail.value.trim();
    if (!val) {
      setFieldError(signInEmail, signInEmailError, "Enter your email address.");
      return false;
    }
    if (!isValidEmail(val)) {
      setFieldError(signInEmail, signInEmailError, "Enter a valid email address.");
      return false;
    }
    setFieldError(signInEmail, signInEmailError, "");
    return true;
  }

  function validateSignInPassword() {
    const val = signInPassword.value;
    if (!val) {
      setFieldError(signInPassword, signInPasswordError, "Enter your password.");
      return false;
    }
    if (val.length < 8) {
      setFieldError(signInPassword, signInPasswordError, "Password must be at least 8 characters.");
      return false;
    }
    setFieldError(signInPassword, signInPasswordError, "");
    return true;
  }

  signInEmail.addEventListener("blur", () => {
    if (signInEmail.value.trim()) validateSignInEmail();
  });
  signInEmail.addEventListener("input", () => {
    if (signInEmail.hasAttribute("aria-invalid")) validateSignInEmail();
    setBanner("");
  });

  signInPassword.addEventListener("blur", () => {
    if (signInPassword.value) validateSignInPassword();
  });
  signInPassword.addEventListener("input", () => {
    if (signInPassword.hasAttribute("aria-invalid")) validateSignInPassword();
    setBanner("");
  });

  // Sign Up Validation & Strength Meter
  function evaluatePasswordStrength(password) {
    if (!password) return { score: 0, label: "Minimum 8 characters" };
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1;

    const labels = [
      "Too short",
      "Weak password",
      "Fair password",
      "Good password",
      "Strong password",
    ];
    return { score, label: labels[score] };
  }

  function renderPasswordStrength() {
    const { score, label } = evaluatePasswordStrength(signUpPassword.value);
    const bars = strengthBars.querySelectorAll(".strength-bar");
    const tierClass =
      score <= 1 ? "is-filled-weak" : score <= 2 ? "is-filled-fair" : "is-filled-strong";

    bars.forEach((bar, index) => {
      bar.className = "strength-bar";
      if (index < score) {
        bar.classList.add(tierClass);
      }
    });

    signUpStrengthLabel.textContent = label;
  }

  function validateSignUpName() {
    const val = signUpName.value.trim();
    if (val.length < 2) {
      setFieldError(signUpName, signUpNameError, "Enter your full name.");
      return false;
    }
    setFieldError(signUpName, signUpNameError, "");
    return true;
  }

  function validateSignUpEmail() {
    const val = signUpEmail.value.trim();
    if (!val) {
      setFieldError(signUpEmail, signUpEmailError, "Enter your email address.");
      return false;
    }
    if (!isValidEmail(val)) {
      setFieldError(signUpEmail, signUpEmailError, "Enter a valid email address.");
      return false;
    }
    setFieldError(signUpEmail, signUpEmailError, "");
    return true;
  }

  function validateSignUpPassword() {
    const val = signUpPassword.value;
    if (val.length < 8) {
      setFieldError(signUpPassword, signUpPasswordError, "Password must be at least 8 characters.");
      return false;
    }
    setFieldError(signUpPassword, signUpPasswordError, "");
    return true;
  }

  function validateTerms() {
    if (!acceptTerms.checked) {
      setFieldError(null, termsError, "Accept the Terms of Service and Privacy Policy to continue.");
      return false;
    }
    setFieldError(null, termsError, "");
    return true;
  }

  signUpName.addEventListener("input", () => {
    syncPassPreview();
    if (signUpName.hasAttribute("aria-invalid")) validateSignUpName();
  });
  signUpName.addEventListener("blur", () => {
    if (signUpName.value.trim()) validateSignUpName();
  });

  signUpEmail.addEventListener("input", () => {
    if (signUpEmail.hasAttribute("aria-invalid")) validateSignUpEmail();
  });
  signUpEmail.addEventListener("blur", () => {
    if (signUpEmail.value.trim()) validateSignUpEmail();
  });

  signUpPassword.addEventListener("input", () => {
    renderPasswordStrength();
    if (signUpPassword.hasAttribute("aria-invalid")) validateSignUpPassword();
  });
  signUpPassword.addEventListener("blur", () => {
    if (signUpPassword.value) validateSignUpPassword();
  });

  acceptTerms.addEventListener("change", () => {
    if (acceptTerms.checked) setFieldError(null, termsError, "");
  });

  // Complete Authentication State
  function completeAuth({ title, accountLabel, holderName, persistence }) {
    successTitle.textContent = title;
    successAccountText.textContent = `Authenticated as ${accountLabel}`;
    sessionPersistence.textContent = persistence;
    passHolderName.textContent = holderName || accountLabel;
    passStatusBadge.textContent = "Verified";
    showView("success");
  }

  // Sign In Submission
  signInForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.isSubmitting) return;

    const emailOk = validateSignInEmail();
    const passOk = validateSignInPassword();
    if (!emailOk || !passOk) {
      if (!emailOk) signInEmail.focus();
      else signInPassword.focus();
      return;
    }

    setBanner("");
    setButtonLoading(signInSubmitBtn, true);

    window.setTimeout(() => {
      setButtonLoading(signInSubmitBtn, false);
      const emailVal = signInEmail.value.trim();

      if (signInPassword.value === "wrongpass") {
        setBanner("Incorrect email or password. Check your credentials and try again.");
        signInPassword.focus();
        return;
      }

      completeAuth({
        title: "Signed in",
        accountLabel: emailVal,
        holderName: emailVal.split("@")[0].replace(/[._]/g, " "),
        persistence: rememberMe.checked ? "30-day trusted device" : "Current browser session",
      });
    }, 600);
  });

  // Sign Up Submission
  signUpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.isSubmitting) return;

    const nameOk = validateSignUpName();
    const emailOk = validateSignUpEmail();
    const passOk = validateSignUpPassword();
    const termsOk = validateTerms();

    if (!nameOk || !emailOk || !passOk || !termsOk) {
      if (!nameOk) signUpName.focus();
      else if (!emailOk) signUpEmail.focus();
      else if (!passOk) signUpPassword.focus();
      return;
    }

    setBanner("");
    setButtonLoading(signUpSubmitBtn, true);

    window.setTimeout(() => {
      setButtonLoading(signUpSubmitBtn, false);
      const fullName = signUpName.value.trim();
      const emailVal = signUpEmail.value.trim();

      completeAuth({
        title: "Account created",
        accountLabel: `${fullName} (${emailVal})`,
        holderName: fullName,
        persistence: "Active new member session",
      });
    }, 650);
  });

  // Password Reset Flow
  openResetBtn.addEventListener("click", () => {
    resetEmailInput.value = signInEmail.value.trim();
    setFieldError(resetEmailInput, resetEmailError, "");
    resetConfirmation.hidden = true;
    showView("reset");
    resetEmailInput.focus();
  });

  backToAuthBtn.addEventListener("click", () => {
    showView("auth");
    signInEmail.focus();
  });

  resetForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.isSubmitting) return;

    const targetEmail = resetEmailInput.value.trim();
    if (!isValidEmail(targetEmail)) {
      setFieldError(resetEmailInput, resetEmailError, "Enter a valid email address.");
      resetEmailInput.focus();
      return;
    }
    setFieldError(resetEmailInput, resetEmailError, "");

    setButtonLoading(resetSubmitBtn, true);
    window.setTimeout(() => {
      setButtonLoading(resetSubmitBtn, false);
      resetConfirmationBody.textContent = `If ${targetEmail} matches an account, a reset link expiring in 15 minutes has been sent.`;
      resetConfirmation.hidden = false;
    }, 550);
  });

  // Demo Credentials & SSO
  fillDemoBtn.addEventListener("click", () => {
    switchAuthMode("signin");
    signInEmail.value = "claire.monet@matinee.film";
    signInPassword.value = "Matinee2026!";
    setFieldError(signInEmail, signInEmailError, "");
    setFieldError(signInPassword, signInPasswordError, "");
    setBanner("");
    showToast("Demo member credentials filled.");
  });

  function handleSso(providerName, emailLabel, holderName) {
    showToast(`Verifying ${providerName} account...`);
    window.setTimeout(() => {
      completeAuth({
        title: "Signed in",
        accountLabel: `${emailLabel} (${providerName})`,
        holderName,
        persistence: `${providerName} federated session`,
      });
    }, 500);
  }

  passkeyBtn.addEventListener("click", () => {
    handleSso("Passkey", "claire.monet@matinee.film", "Claire Monet");
  });

  googleSsoBtn.addEventListener("click", () => {
    handleSso("Google", "claire.monet@gmail.com", "Claire Monet");
  });

  appleSsoBtn.addEventListener("click", () => {
    handleSso("Apple", "c.monet@icloud.com", "Claire Monet");
  });

  continuePortalBtn.addEventListener("click", () => {
    showToast("Authentication verified. Ready to route to the ticketing portal.");
  });

  signOutBtn.addEventListener("click", () => {
    signInPassword.value = "";
    signUpPassword.value = "";
    acceptTerms.checked = false;
    renderPasswordStrength();
    showView("auth");
    switchAuthMode("signin");
    signInEmail.focus();
  });

  // Initial State
  renderPasswordStrength();
  syncPassPreview();
})();

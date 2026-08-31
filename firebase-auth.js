import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
  import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    onAuthStateChanged,
    signOut
  } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

  const firebaseConfig = {
    apiKey: "AIzaSyDrKmEVfGsmDve-UkfDOGUoFwuVfqC3JKM",
    authDomain: "portofolio-adrian.firebaseapp.com",
    projectId: "portofolio-adrian",
    storageBucket: "portofolio-adrian.firebasestorage.app",
    messagingSenderId: "109464290319",
    appId: "1:109464290319:web:5140b3e452ef4627570f7a",
    measurementId: "G-P12D6ZY2D8"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  const btnSignIn = document.getElementById('btnSignIn');
  const btnSignUp = document.getElementById('btnSignUp');
  const userChip = document.getElementById('userChip');
  const userChipName = document.getElementById('userChipName');
  const btnLogout = document.getElementById('btnLogout');

  const formSignin = document.getElementById('formSignin');
  const formSignup = document.getElementById('formSignup');
  const signinError = document.getElementById('signinError');
  const signupError = document.getElementById('signupError');
  const btnSigninSubmit = document.getElementById('btnSigninSubmit');
  const btnSignupSubmit = document.getElementById('btnSignupSubmit');

  function terjemahkanError(code){
    const lang = window.getCurrentLang ? window.getCurrentLang() : 'id';
    const e = (window.T && window.T[lang] && window.T[lang].authErrors) || {};
    const map = {
      'auth/email-already-in-use': e.emailInUse,
      'auth/invalid-email': e.invalidEmail,
      'auth/weak-password': e.weakPassword,
      'auth/user-not-found': e.userNotFound,
      'auth/wrong-password': e.wrongPassword,
      'auth/invalid-credential': e.invalidCredential,
      'auth/too-many-requests': e.tooManyRequests,
      'auth/operation-not-allowed': e.operationNotAllowed,
      'auth/network-request-failed': e.networkFailed,
    };
    return map[code] || e.generic || 'Terjadi kesalahan. Silakan coba lagi.';
  }

  // ---- SIGN UP ----
  formSignup.addEventListener('submit', async (e) => {
    e.preventDefault();
    signupError.style.display = 'none';
    btnSignupSubmit.disabled = true;
    btnSignupSubmit.textContent = window.t('btn.memproses');
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });
      formSignup.reset();
      closeModal();
    } catch (err) {
      signupError.textContent = terjemahkanError(err.code);
      signupError.style.display = 'block';
    } finally {
      btnSignupSubmit.disabled = false;
      btnSignupSubmit.textContent = window.t('btn.signup');
    }
  });

  // ---- SIGN IN ----
  formSignin.addEventListener('submit', async (e) => {
    e.preventDefault();
    signinError.style.display = 'none';
    btnSigninSubmit.disabled = true;
    btnSigninSubmit.textContent = window.t('btn.memproses');
    const email = document.getElementById('signinEmail').value;
    const password = document.getElementById('signinPassword').value;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      formSignin.reset();
      closeModal();
    } catch (err) {
      signinError.textContent = terjemahkanError(err.code);
      signinError.style.display = 'block';
    } finally {
      btnSigninSubmit.disabled = false;
      btnSigninSubmit.textContent = window.t('btn.masuk');
    }
  });

  // ---- LOGOUT ----
  btnLogout.addEventListener('click', () => { signOut(auth); });

  // ---- STATUS LOGIN (otomatis update tampilan navbar) ----
  onAuthStateChanged(auth, (user) => {
    if (user) {
      btnSignIn.style.display = 'none';
      btnSignUp.style.display = 'none';
      userChip.style.display = 'flex';
      userChipName.textContent = user.displayName || user.email;
    } else {
      btnSignIn.style.display = 'inline-flex';
      btnSignUp.style.display = 'inline-flex';
      userChip.style.display = 'none';
    }
  });

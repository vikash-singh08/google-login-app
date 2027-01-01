import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDQA0S8aBk_5ACwgVtnWopXKIFecN0quH4",
  authDomain: "netfilix-clone-4ea3a.firebaseapp.com",
  projectId: "netfilix-clone-4ea3a",
  storageBucket: "netfilix-clone-4ea3a.firebasestorage.app",
  messagingSenderId: "566852340970",
  appId: "1:566852340970:web:67f47a58d45e7d78c81b93",
  measurementId: "G-5T2H2YF7DN",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
try {
  getAnalytics(app);
} catch {
  // Analytics may be unavailable in some local/privacy environments
}
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

// DOM elements
const loginView = document.getElementById("login-view");
const profileView = document.getElementById("profile-view");
const googleLoginBtn = document.getElementById("google-login-btn");
const demoLoginBtn = document.getElementById("demo-login-btn");
const logoutBtn = document.getElementById("logout-btn");
const errorMsg = document.getElementById("error-msg");

const userAvatar = document.getElementById("user-avatar");
const authBadge = document.getElementById("auth-badge");
const userName = document.getElementById("user-name");
const userEmail = document.getElementById("user-email");
const userId = document.getElementById("user-id");
const userJson = document.getElementById("user-json");

const DEMO_STORAGE_KEY = "google_login_app_demo_user";

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
}

function clearError() {
  errorMsg.textContent = "";
  errorMsg.classList.add("hidden");
}

function renderProfile(user) {
  loginView.classList.add("hidden");
  profileView.classList.remove("hidden");

  userAvatar.src =
    user.photoURL ||
    "data:image/svg+xml;utf8," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88"><rect width="88" height="88" fill="#4285F4"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="system-ui" font-size="36" font-weight="700">U</text></svg>'
      );
  userName.textContent = user.displayName || "Google User";
  userEmail.textContent = user.email || "";
  userId.textContent = user.uid || "-";
  authBadge.textContent = user.isDemo ? "Demo" : "Firebase";
  userJson.textContent = JSON.stringify(
    {
      uid: user.uid,
      displayName: user.displayName,
      email: user.email,
      emailVerified: user.emailVerified,
      photoURL: user.photoURL,
      provider: user.isDemo ? "demo" : "google.com",
    },
    null,
    2
  );
}

function renderLogin() {
  profileView.classList.add("hidden");
  loginView.classList.remove("hidden");
}

// Listen for Firebase auth state changes
onAuthStateChanged(auth, (firebaseUser) => {
  if (firebaseUser) {
    localStorage.removeItem(DEMO_STORAGE_KEY);
    renderProfile({
      uid: firebaseUser.uid,
      displayName: firebaseUser.displayName,
      email: firebaseUser.email,
      emailVerified: firebaseUser.emailVerified,
      photoURL: firebaseUser.photoURL,
      isDemo: false,
    });
    return;
  }

  const demoSaved = localStorage.getItem(DEMO_STORAGE_KEY);
  if (demoSaved) {
    try {
      renderProfile(JSON.parse(demoSaved));
      return;
    } catch {
      localStorage.removeItem(DEMO_STORAGE_KEY);
    }
  }
  renderLogin();
});

// Google Sign-In with Firebase Popup
googleLoginBtn.addEventListener("click", async () => {
  clearError();
  googleLoginBtn.disabled = true;
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    console.error("Firebase Google Sign-In error:", err);
    if (err.code === "auth/popup-closed-by-user") {
      showError("Login popup band ho gaya. Dobara try karein.");
    } else if (err.code === "auth/operation-not-allowed") {
      showError(
        "Firebase Console mein Authentication → Sign-in method → Google enable karein."
      );
    } else if (err.code === "auth/unauthorized-domain") {
      showError(
        "Is domain ko Firebase Console → Authentication → Settings → Authorized domains mein add karein."
      );
    } else {
      showError(`Login failed: ${err.message}`);
    }
  } finally {
    googleLoginBtn.disabled = false;
  }
});

// Demo login fallback
demoLoginBtn.addEventListener("click", () => {
  clearError();
  const demoUser = {
    uid: "demo-109876543210",
    displayName: "Demo User",
    email: "demo.user@gmail.com",
    emailVerified: true,
    photoURL:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88"><rect width="88" height="88" fill="#4285F4"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="system-ui" font-size="36" font-weight="700">D</text></svg>'
      ),
    isDemo: true,
  };
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(demoUser));
  renderProfile(demoUser);
});

// Sign Out
logoutBtn.addEventListener("click", async () => {
  clearError();
  localStorage.removeItem(DEMO_STORAGE_KEY);
  try {
    await signOut(auth);
  } catch (err) {
    console.error("Sign out error:", err);
  }
  renderLogin();
});

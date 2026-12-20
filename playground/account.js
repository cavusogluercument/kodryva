(() => {
  const status = document.querySelector("#account-status");
  const form = document.querySelector("#account-form");
  const emailInput = document.querySelector("#account-email");
  const passwordInput = document.querySelector("#account-password");
  const signUpButton = document.querySelector("#account-signup");
  const signOutButton = document.querySelector("#account-signout");
  const signInButton = document.querySelector("#account-signin");
  const config = window.OOP_SUPABASE_CONFIG || {};
  let client = null;
  let currentUser = null;
  let syncTimer = null;
  let syncInFlight = false;
  let syncQueued = false;

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.dataset.state = isError ? "error" : "normal";
  }

  function setAuthenticated(user) {
    currentUser = user || null;
    emailInput.disabled = Boolean(user);
    passwordInput.disabled = Boolean(user);
    signInButton.hidden = Boolean(user);
    signUpButton.hidden = Boolean(user);
    signOutButton.hidden = !user;
    if (user) {
      emailInput.value = user.email || "";
      passwordInput.value = "";
      setStatus("Signed in as " + (user.email || "your account") + ". Syncing your learning progress…");
    } else {
      setStatus("You are signed out. Your progress remains saved in this browser.");
    }
  }

  function getSnapshot() {
    return window.OOP_ACADEMY_SYNC?.getSnapshot?.() || { missions: [], stages: [] };
  }

  async function saveSnapshot() {
    if (!client || !currentUser) return;
    if (syncInFlight) {
      syncQueued = true;
      return;
    }
    syncInFlight = true;
    try {
      const snapshot = getSnapshot();
      const { error } = await client.from("academy_progress").upsert({
        user_id: currentUser.id,
        missions: snapshot.missions,
        stages: snapshot.stages,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
      if (error) throw error;
      setStatus("Signed in as " + (currentUser.email || "your account") + ". Cloud progress is up to date.");
    } catch (error) {
      setStatus("Cloud sync failed: " + error.message + " Your local progress is still available.", true);
    } finally {
      syncInFlight = false;
      if (syncQueued) {
        syncQueued = false;
        saveSnapshot();
      }
    }
  }

  async function syncProgress() {
    if (!client || !currentUser) return;
    try {
      const { data, error } = await client
        .from("academy_progress")
        .select("missions, stages")
        .eq("user_id", currentUser.id)
        .maybeSingle();
      if (error) throw error;
      if (data) {
        window.OOP_ACADEMY_SYNC?.mergeSnapshot?.({
          missions: data.missions,
          stages: data.stages
        });
      }
      await saveSnapshot();
    } catch (error) {
      setStatus("Could not load cloud progress: " + error.message + " Local progress has not been deleted.", true);
    }
  }

  async function signIn(event) {
    event.preventDefault();
    if (!client) return;
    signInButton.disabled = true;
    try {
      const { error } = await client.auth.signInWithPassword({
        email: emailInput.value.trim(),
        password: passwordInput.value
      });
      if (error) throw error;
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      signInButton.disabled = false;
    }
  }

  async function signUp() {
    if (!client || !form.reportValidity()) return;
    signUpButton.disabled = true;
    try {
      const { data, error } = await client.auth.signUp({
        email: emailInput.value.trim(),
        password: passwordInput.value
      });
      if (error) throw error;
      if (!data.session) {
        setStatus("Account created. Check your email to confirm the address, then sign in.");
      } else {
        setStatus("Account created. Your learning progress is ready to sync.");
      }
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      signUpButton.disabled = false;
    }
  }

  async function signOut() {
    if (!client) return;
    signOutButton.disabled = true;
    try {
      const { error } = await client.auth.signOut();
      if (error) throw error;
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      signOutButton.disabled = false;
    }
  }

  if (!config.url || !config.anonKey || !window.supabase?.createClient) {
    setStatus("Cloud accounts are not configured yet. Local learning and progress continue to work normally.");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      setStatus("Add your Supabase project URL and public anon key to supabase-config.js first.");
    });
    signUpButton.addEventListener("click", () => setStatus("Add your Supabase project URL and public anon key to supabase-config.js first."));
    signOutButton.hidden = true;
    return;
  }

  client = window.supabase.createClient(config.url, config.anonKey);
  form.addEventListener("submit", signIn);
  signUpButton.addEventListener("click", signUp);
  signOutButton.addEventListener("click", signOut);

  window.addEventListener("academy:progress-changed", () => {
    if (!currentUser) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(saveSnapshot, 700);
  });

  client.auth.onAuthStateChange((event, session) => {
    const user = session?.user || null;
    setAuthenticated(user);
    if (user && (event === "SIGNED_IN" || event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED")) {
      queueMicrotask(syncProgress);
    }
  });

  client.auth.getSession().then(({ data, error }) => {
    if (error) setStatus("Authentication status could not be checked: " + error.message, true);
    else if (!data.session) setAuthenticated(null);
  });
})();

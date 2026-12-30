/* Data access is isolated here so local demo storage can be replaced by an API later. */
const STORAGE_KEYS = {
  auth: "weconnect.auth",
  student: "weconnect.student",
  buddies: "weconnect.buddies",
  senior: "weconnect.senior",
  joined: "weconnect.joined",
  stories: "weconnect.stories",
  rsvps: "weconnect.rsvps"
};

const sampleBuddies = [
  { name: "Naina Kulkarni", state: "Maharashtra", language: ["Marathi", "Hindi"], interests: ["Vegetarian", "Regional / home-style"], year: "PGDM · 2nd year", phone: "+91 98765 01010", email: "naina.kulkarni@weschool.edu", bio: "Moved to Mumbai for school too. Always happy to share my favourite misal spots and help you find your feet!" },
  { name: "Riya Shah", state: "Gujarat", language: ["Gujarati", "Hindi"], interests: ["Vegetarian", "Jain"], year: "PGDM · 2nd year", phone: "+91 98765 02020", email: "riya.shah@weschool.edu", bio: "Gujarati food, garba nights and all the best study corners — ask me anything about making Mumbai yours." },
  { name: "Arjun Iyer", state: "Tamil Nadu", language: ["Tamil", "English"], interests: ["Vegetarian", "Vegan"], year: "PGDM · 2nd year", phone: "+91 98765 03030", email: "arjun.iyer@weschool.edu", bio: "Here for a good filter coffee, a campus tour or just someone to talk to. Welcome to WeSchool!" },
  { name: "Meera Banerjee", state: "West Bengal", language: ["Bengali", "Hindi"], interests: ["Non-vegetarian", "Regional / home-style"], year: "PGDM · 2nd year", phone: "+91 98765 04040", email: "meera.banerjee@weschool.edu", bio: "Found the best Bengali meals near campus and happy to share my Mumbai survival guide. Let's connect!" },
  { name: "Devika Nair", state: "Kerala", language: ["Malayalam", "English"], interests: ["Vegetarian", "Regional / home-style"], year: "PGDM · 2nd year", phone: "+91 98765 05050", email: "devika.nair@weschool.edu", bio: "A fellow Malayali who knows where to find a comforting sadya and the quietest corners on campus." }
];

const foodPlaces = [
  { name: "Aai's Kitchen", category: "Tiffin", state: "Maharashtra", cuisineType: "Maharashtrian", diets: ["Veg"], cuisine: "Maharashtrian · Home-style", location: "Vile Parle East · 1.2 km", address: "Demo location near Vile Parle East Station, Mumbai, Maharashtra", mapQuery: "Vile Parle East Station, Mumbai, Maharashtra", services: ["Daily home-style lunch tiffin", "Weekly meal plans", "Vegetarian and Jain-friendly requests"], reviews: [{ name: "Aarohi P.", rating: 5, text: "Comforting home-style food and generous portions. The weekly plan made busy class days easier." }, { name: "Kunal R.", rating: 5, text: "Reliable delivery and lovely varan-bhaat. I appreciated the clear meal schedule." }], contact: "+91 98201 44110", icon: "🍲", art: 1, badge: "HOMESTYLE FAVOURITE", rating: "★ 4.9", hours: "Daily, 11 AM – 9 PM" },
  { name: "Gujarati Thali House", category: "Restaurant", state: "Gujarat", cuisineType: "Gujarati", diets: ["Veg"], cuisine: "Gujarati · Jain options", location: "Andheri East · 2.4 km", address: "Demo location near Andheri East Station, Mumbai, Maharashtra", mapQuery: "Andheri East Station, Mumbai, Maharashtra", services: ["Gujarati thali and seasonal specials", "Jain-friendly meal options", "Dine-in and takeaway"], reviews: [{ name: "Riya S.", rating: 5, text: "A filling Gujarati thali with plenty of variety. Good option when I miss food from home." }, { name: "Nikhil D.", rating: 4, text: "The staff helped with Jain options and the takeaway was neatly packed." }], contact: "+91 98202 38567", icon: "🥘", art: 2, badge: "JAIN-FRIENDLY", rating: "★ 4.7", hours: "Daily, 12 PM – 10 PM" },
  { name: "Madras Cafe", category: "Restaurant", state: "Tamil Nadu", cuisineType: "South Indian", diets: ["Veg", "Non-veg"], cuisine: "South Indian · Tamil", location: "Vile Parle West · 1.8 km", address: "Demo location near Vile Parle West Station, Mumbai, Maharashtra", mapQuery: "Vile Parle West Station, Mumbai, Maharashtra", services: ["Breakfast and South Indian meals", "Vegetarian and non-vegetarian menu", "Dine-in and takeaway"], reviews: [{ name: "Arjun I.", rating: 5, text: "Crisp dosas and quick service. A nice spot for breakfast before lectures." }, { name: "Sneha M.", rating: 4, text: "Good filter coffee and a broad menu. It can get busy around lunch." }], contact: "+91 98203 22771", icon: "🥥", art: 3, badge: "STUDENT PICK", rating: "★ 4.8", hours: "Daily, 7 AM – 10 PM" },
  { name: "Dabba by Shilpa", category: "Tiffin", state: "Delhi", cuisineType: "North Indian", diets: ["Veg"], cuisine: "North Indian · Vegetarian", location: "Santacruz East · 3 km", address: "Demo location near Santacruz East Station, Mumbai, Maharashtra", mapQuery: "Santacruz East Station, Mumbai, Maharashtra", services: ["Lunch and dinner tiffin subscriptions", "Custom weekly meal plans", "Campus-area delivery"], reviews: [{ name: "Dev M.", rating: 5, text: "The subscription is easy to manage and the meals feel freshly made." }, { name: "Ishita K.", rating: 5, text: "Helpful portions and dependable delivery during exam week." }], contact: "+91 98204 66331", icon: "🍛", art: 4, badge: "LUNCH SUBSCRIPTIONS", rating: "★ 4.8", hours: "Mon – Sat, 10 AM – 8 PM" },
  { name: "Maa's Bengali Kitchen", category: "Tiffin", state: "West Bengal", cuisineType: "Bengali", diets: ["Veg", "Non-veg"], cuisine: "Bengali · Fish & vegetarian", location: "Andheri East · 2.1 km", address: "Demo location near Andheri East Station, Mumbai, Maharashtra", mapQuery: "Andheri East Station, Mumbai, Maharashtra", services: ["Bengali fish meals and vegetarian dishes", "Weekly tiffin subscriptions", "Advance orders for weekend specials"], reviews: [{ name: "Moumita B.", rating: 5, text: "The fish curry reminded me of home. Weekly ordering was straightforward." }, { name: "Rohan G.", rating: 4, text: "Great variety in the vegetarian meals too. Order a little early on weekends." }], contact: "+91 98205 11442", icon: "🍚", art: 5, badge: "WEEKLY TIFFIN", rating: "★ 4.6", hours: "Mon – Sat, 11 AM – 8 PM" },
  { name: "Kerala Cafe", category: "Restaurant", state: "Kerala", cuisineType: "Kerala", diets: ["Veg", "Non-veg"], cuisine: "Kerala · Vegetarian options", location: "Vile Parle East · 1.5 km", address: "Demo location near Vile Parle East Station, Mumbai, Maharashtra", mapQuery: "Vile Parle East Station, Mumbai, Maharashtra", services: ["Kerala meals and seasonal sadya", "Vegetarian and non-vegetarian options", "Dine-in and takeaway"], reviews: [{ name: "Devika N.", rating: 5, text: "The Kerala-style meals were a welcome taste of home. Friendly service." }, { name: "Akhil T.", rating: 4, text: "Good variety and an especially nice Sunday sadya." }], contact: "+91 98206 74120", icon: "🥥", art: 6, badge: "SADYA ON SUNDAYS", rating: "★ 4.7", hours: "Daily, 11 AM – 10 PM" }
];

const localServices = [
  { name: "Parle Fresh Mart", category: "Groceries", subtitle: "Groceries · Everyday essentials", location: "Vile Parle East · 800 m", address: "Demo location near Vile Parle East Station, Mumbai, Maharashtra", mapQuery: "Vile Parle East Station, Mumbai, Maharashtra", services: ["Fresh produce and pantry staples", "Packaged snacks and beverages", "Daily household essentials"], reviews: [{ name: "Aarav M.", rating: 5, text: "A handy neighborhood stop for basics after class. Good range of snacks." }, { name: "Mitali S.", rating: 4, text: "Convenient location and helpful staff. Some items sell out in the evening." }], contact: "+91 98211 41231", icon: "🧺", art: 1, badge: "STUDENT-FRIENDLY", hours: "Daily, 8 AM – 10 PM" },
  { name: "Green Basket Organics", category: "Groceries", subtitle: "Fresh produce · Pantry staples", location: "Irla Market · 1.4 km", address: "Demo location near Irla Market, Vile Parle West, Mumbai", mapQuery: "Irla Market, Vile Parle West, Mumbai", services: ["Seasonal fruits and vegetables", "Organic pantry products", "Reusable bag options"], reviews: [{ name: "Rhea P.", rating: 5, text: "Fresh vegetables and a nice selection of pantry staples." }, { name: "Kabir L.", rating: 4, text: "A little farther from campus, but useful for a weekly grocery run." }], contact: "+91 98212 77520", icon: "🥬", art: 2, badge: "FRESH DAILY", hours: "Daily, 9 AM – 9 PM" },
  { name: "QuickWash Laundry", category: "Laundry", subtitle: "Laundry · Wash & fold", location: "Vile Parle East · 600 m", address: "Demo location near Vile Parle East Station, Mumbai, Maharashtra", mapQuery: "Vile Parle East Station, Mumbai, Maharashtra", services: ["Wash and fold by weight", "Ironing and garment care", "Sample pickup and drop-off service"], reviews: [{ name: "Siddharth V.", rating: 5, text: "Pickup made laundry day easy. Clothes came back neatly folded." }, { name: "Ananya R.", rating: 4, text: "Helpful for weekly loads; confirm turnaround time when booking." }], contact: "+91 98213 90511", icon: "🫧", art: 3, badge: "PICKUP AVAILABLE", hours: "Mon – Sat, 8 AM – 8 PM" },
  { name: "Campus Care Pharmacy", category: "Health", subtitle: "Pharmacy · Personal care", location: "Near WeSchool gate · 400 m", address: "Demo location near WeSchool gate, Vile Parle East, Mumbai", mapQuery: "WeSchool, Vile Parle East, Mumbai", services: ["Common over-the-counter medicines", "Personal care and first-aid supplies", "Prescription support (subject to availability)"], reviews: [{ name: "Naina K.", rating: 5, text: "Close to campus and easy to find essentials. The staff were helpful." }, { name: "Om P.", rating: 4, text: "Convenient late hours. Call ahead for specific items." }], contact: "+91 98214 31885", icon: "✚", art: 4, badge: "OPEN LATE", hours: "Daily, 8 AM – 11 PM" },
  { name: "Dr. Joshi Family Clinic", category: "Health", subtitle: "General physician · Clinic", location: "Vile Parle East · 900 m", address: "Demo location in Vile Parle East, Mumbai, Maharashtra", mapQuery: "Vile Parle East, Mumbai, Maharashtra", services: ["General physician consultations", "Appointment-based visits", "Basic health check-ups"], reviews: [{ name: "Pranav S.", rating: 5, text: "Clear explanations and a calm appointment experience." }, { name: "Tara D.", rating: 4, text: "Easy to book a visit. Check the clinic hours before heading over." }], contact: "+91 98215 44129", icon: "⚕", art: 5, badge: "BY APPOINTMENT", hours: "Mon – Sat, 10 AM – 7 PM" },
  { name: "Parle Stationers", category: "Other", subtitle: "Prints · Stationery · Supplies", location: "Vile Parle East · 1 km", address: "Demo location in Vile Parle East, Mumbai, Maharashtra", mapQuery: "Vile Parle East, Mumbai, Maharashtra", services: ["Photocopying and document printing", "Binding and lamination", "Stationery and project supplies"], reviews: [{ name: "Ira M.", rating: 5, text: "Quick printing and binding for project submissions." }, { name: "Harsh B.", rating: 4, text: "Useful campus-area shop with the basics for class." }], contact: "+91 98216 52003", icon: "✎", art: 6, badge: "PRINT & BIND", hours: "Mon – Sat, 9 AM – 8 PM" }
];

const communities = [
  { name: "Marathi Mandal", state: "Maharashtra", icon: "🌿", color: "#edf1e6", description: "Modaks, marathi natak and a little bit of home.", members: 42, meetup: "Wednesday chai circle · 5:30 PM · Student lounge", welcome: "Meet fellow Marathi speakers and students curious about the culture. Swap Mumbai tips, recipes and favourite local spots.", activities: ["Festival and food get-togethers", "Marathi film and natak nights", "Neighbourhood food walks"] },
  { name: "Gujarati Circle", state: "Gujarat", icon: "🪁", color: "#f6eee1", description: "Garba, Gujarati thalis and good company.", members: 36, meetup: "Thursday evening catch-up · 5:00 PM · Campus cafe", welcome: "A friendly place to find familiar flavours, practise Gujarati and make plans for the next campus celebration.", activities: ["Garba and folk-dance practice", "Gujarati food meet-ups", "Festival craft and music sessions"] },
  { name: "Tamil Sangam", state: "Tamil Nadu", icon: "🌺", color: "#f4e8e4", description: "Tamil traditions, filter coffee and new friends.", members: 29, meetup: "Friday filter-coffee hour · 4:30 PM · Student lounge", welcome: "Drop in for a relaxed conversation, Tamil language exchange or tips for settling into Mumbai.", activities: ["Tamil movie and music evenings", "Coffee and conversation circles", "Regional food discoveries"] },
  { name: "Bengal Collective", state: "West Bengal", icon: "🎨", color: "#efebf3", description: "Adda, art and the flavours of Bengal.", members: 24, meetup: "Wednesday adda · 5:00 PM · Library courtyard", welcome: "Share stories, find a little adda between classes and celebrate the many ways to experience Bengali culture.", activities: ["Art, poetry and adda evenings", "Bengali food meet-ups", "Festival and music gatherings"] },
  { name: "Kerala Kootam", state: "Kerala", icon: "🥥", color: "#eaf0e6", description: "Onam memories and a taste of God's own country.", members: 21, meetup: "Saturday campus catch-up · 11:00 AM · Campus cafe", welcome: "A warm circle for Malayalam speakers and anyone who would like to learn about Kerala's food and traditions.", activities: ["Onam and seasonal celebrations", "Malayalam conversation meet-ups", "Kerala food and film recommendations"] },
  { name: "North Star", state: "Delhi", icon: "✨", color: "#f5eee1", description: "Chai, chaat and stories from up north.", members: 31, meetup: "Tuesday chai break · 5:30 PM · Student lounge", welcome: "Find familiar conversation, share city survival tips and explore the many regional roots represented in the north.", activities: ["Chai and chaat meet-ups", "Campus and city orientation walks", "Music, games and story swaps"] },
  { name: "Punjab Da Pind", state: "Punjab", icon: "🌾", color: "#f2e9e2", description: "Bhangra beats and a whole lot of warmth.", members: 18, meetup: "Friday music meet-up · 5:00 PM · Amphitheatre", welcome: "Bring your energy or just come say hello. Everyone is welcome to join the music, food and conversations.", activities: ["Bhangra and folk-music sessions", "Punjabi food discoveries", "Festival celebrations and games"] },
  { name: "Karnataka Collective", state: "Karnataka", icon: "☕", color: "#e9efed", description: "Filter kaapi, Kannada and campus life.", members: 27, meetup: "Monday coffee catch-up · 4:30 PM · Campus cafe", welcome: "Connect over coffee, swap Bengaluru and campus tips, or find a partner for a Kannada language exchange.", activities: ["Filter-coffee conversations", "Kannada language exchange", "Regional food and culture meet-ups"] }
];

const events = [
  { id: "potluck", type: "FOOD & FRIENDS", title: "Potluck: A plate from home", place: "Student lounge · 5:30 PM", color: "", description: "Bring a favourite snack or dish, meet students from across the campus and swap the stories behind the food.", host: "WeConnect student volunteers", attendees: 18, agenda: ["Welcome and introductions", "Share a dish or a food memory", "Open mingling and recipe swaps"] },
  { id: "campus-walk", type: "CAMPUS WALK", title: "First-week campus crawl", place: "Meet at the main gate · 4:00 PM", color: "date-lilac", description: "Take an easy guided loop around campus, learn where to find the essentials and meet other new students along the way.", host: "Senior buddy volunteers", attendees: 12, agenda: ["Meet at the main gate", "Explore student spaces and useful services", "Finish with an optional campus-cafe stop"] },
  { id: "garba", type: "CULTURAL NIGHT", title: "Little garba, big energy", place: "Amphitheatre · 6:00 PM", color: "", description: "A beginner-friendly evening of garba, music and community. You can dance, watch or simply enjoy the atmosphere.", host: "Gujarati Circle and student volunteers", attendees: 25, agenda: ["Warm-up and basic steps", "Open dance and music", "Group photo and refreshments"] },
  { id: "coffee", type: "MEET & GREET", title: "Coffee with your community", place: "Campus cafe · 4:30 PM", color: "date-lilac", description: "A low-key way to meet people from your regional circle, ask campus questions and make plans for the week.", host: "Regional community coordinators", attendees: 16, agenda: ["Grab a drink and find a seat", "Small-group introductions", "Share ideas for future meet-ups"] }
];

const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error);
    return fallback;
  }
};
const writeStore = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${key} to local storage.`, error);
    showToast("Your changes couldn't be saved on this device. Please try again.");
    return false;
  }
  return true;
};

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

const navLinks = [...document.querySelectorAll(".nav-link")];
const viewNames = {
  dashboard: "My dashboard",
  registration: "Join the community",
  food: "Food directory",
  services: "Local services",
  community: "Community"
};
function navigate(view, updateHash = true) {
  if (!viewNames[view]) return;
  document.querySelectorAll(".view-section").forEach((section) => section.classList.toggle("active", section.id === `view-${view}`));
  navLinks.forEach((link) => link.classList.toggle("active", link.dataset.view === view));
  document.getElementById("page-crumb").textContent = viewNames[view];
  document.getElementById("sidebar").classList.remove("open");
  if (updateHash) history.replaceState(null, "", `#${view}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function showWorkspace(name, view = "dashboard") {
  document.getElementById("landing-page").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  const displayName = name || "WeSchool Student";
  document.getElementById("sidebar-name").textContent = displayName;
  document.querySelectorAll(".avatar-you").forEach((avatar) => avatar.textContent = displayName.charAt(0).toUpperCase());
  navigate(view);
}
function nameFromEmail(email) {
  const localPart = email.split("@")[0].replace(/[._-]+/g, " ").trim();
  return localPart.replace(/\b\w/g, (letter) => letter.toUpperCase()) || "WeSchool Student";
}
function setLoginError(message) {
  const error = document.getElementById("login-error");
  error.textContent = message;
  error.classList.toggle("hidden", !message);
}
document.getElementById("login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const email = String(form.get("email")).trim().toLowerCase();
  const student = readStore(STORAGE_KEYS.student, null);
  const buddies = readStore(STORAGE_KEYS.buddies, []);
  const profile = student && student.email.toLowerCase() === email ? student : buddies.find((buddy) => buddy.email.toLowerCase() === email);
  const user = { email, name: profile ? profile.name : nameFromEmail(email) };
  if (!writeStore(STORAGE_KEYS.auth, user)) {
    setLoginError("We couldn't save your sign-in on this device. Please try again.");
    return;
  }
  setLoginError("");
  showWorkspace(user.name);
  showToast(`Welcome back, ${user.name.split(" ")[0]}!`);
});
document.getElementById("demo-login").addEventListener("click", () => {
  const form = document.getElementById("login-form");
  form.elements.email.value = "student@weschool.edu";
  form.elements.password.value = "welcome123";
  form.requestSubmit();
});
document.getElementById("password-toggle").addEventListener("click", (event) => {
  const password = document.querySelector('#login-form [name="password"]');
  const isVisible = password.type === "text";
  password.type = isVisible ? "password" : "text";
  event.currentTarget.textContent = isVisible ? "Show" : "Hide";
  event.currentTarget.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
});
let lastRegistrationTrigger;
function openRegistration(event) {
  lastRegistrationTrigger = event.currentTarget;
  const loginPanel = document.getElementById("landing-login-panel");
  const signupPanel = document.getElementById("landing-signup-panel");
  document.getElementById("landing-login").setAttribute("aria-labelledby", "signup-heading");
  loginPanel.classList.add("hidden");
  signupPanel.classList.remove("hidden");
  signupPanel.classList.remove("signup-enter");
  void signupPanel.offsetWidth;
  signupPanel.classList.add("signup-enter");
  document.getElementById("signup-heading").focus({ preventScroll: true });
  if (window.matchMedia("(max-width: 680px)").matches) {
    signupPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}
function closeRegistration() {
  document.getElementById("landing-signup-panel").classList.add("hidden");
  document.getElementById("landing-login-panel").classList.remove("hidden");
  document.getElementById("landing-login").setAttribute("aria-labelledby", "login-heading");
  if (lastRegistrationTrigger) lastRegistrationTrigger.focus();
}
document.getElementById("landing-register").addEventListener("click", openRegistration);
document.getElementById("landing-register-inline").addEventListener("click", openRegistration);
document.getElementById("landing-back-to-login").addEventListener("click", closeRegistration);
document.querySelectorAll("[data-landing-role]").forEach((button) => button.addEventListener("click", () => {
  const senior = button.dataset.landingRole === "senior";
  document.querySelectorAll("[data-landing-role]").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  document.getElementById("landing-student-form").classList.toggle("hidden", senior);
  document.getElementById("landing-senior-form").classList.toggle("hidden", !senior);
}));
document.getElementById("landing-student-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const student = Object.fromEntries(new FormData(event.currentTarget).entries());
  const error = document.getElementById("signup-error");
  error.textContent = "";
  error.classList.add("hidden");
  if (!writeStore(STORAGE_KEYS.student, student)) {
    error.textContent = "We couldn't save your profile on this device. Please try again.";
    error.classList.remove("hidden");
    return;
  }
  const auth = { email: student.email.toLowerCase(), name: student.name };
  if (!writeStore(STORAGE_KEYS.auth, auth)) {
    error.textContent = "Your profile was saved, but we couldn't start your session. Please try signing in.";
    error.classList.remove("hidden");
    return;
  }
  renderBuddy(chooseBuddy(student));
  showWorkspace(student.name);
  showToast(`Welcome, ${student.name.split(" ")[0]}! We found a buddy for you.`);
});
document.getElementById("landing-senior-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.currentTarget).entries());
  const newSenior = {
    name: values.name,
    email: values.email,
    phone: values.phone,
    state: values.state,
    language: values.language.split(",").map((item) => item.trim()).filter(Boolean),
    interests: [],
    bio: values.background,
    year: "PGDM · 2nd year"
  };
  const error = document.getElementById("senior-signup-error");
  error.textContent = "";
  error.classList.add("hidden");
  const seniors = readStore(STORAGE_KEYS.buddies, []);
  seniors.unshift(newSenior);
  if (!writeStore(STORAGE_KEYS.buddies, seniors)) {
    error.textContent = "We couldn't save your buddy profile on this device. Please try again.";
    error.classList.remove("hidden");
    return;
  }
  if (!writeStore(STORAGE_KEYS.auth, { email: newSenior.email.toLowerCase(), name: newSenior.name })) {
    error.textContent = "Your buddy profile was saved, but we couldn't start your session. Please try signing in.";
    error.classList.remove("hidden");
    return;
  }
  showWorkspace(newSenior.name, "registration");
  showToast(`Thanks, ${newSenior.name.split(" ")[0]}! You're on the buddy list.`);
  event.currentTarget.reset();
});
document.getElementById("logout-button").addEventListener("click", () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.auth);
  } catch (error) {
    console.error("Unable to clear the WeConnect session.", error);
    showToast("We couldn't sign you out. Please try again.");
    return;
  }
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("landing-page").classList.remove("hidden");
  document.querySelector('#login-form [name="password"]').value = "";
  history.replaceState(null, "", location.pathname);
  window.scrollTo({ top: 0, behavior: "smooth" });
});
navLinks.forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  navigate(link.dataset.view);
}));
document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.go)));
document.querySelectorAll(".quick-card").forEach((card) => card.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") navigate(card.dataset.go);
}));
document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
window.addEventListener("hashchange", () => navigate(location.hash.slice(1) || "dashboard", false));

function chooseBuddy(student) {
  const registeredSeniors = readStore(STORAGE_KEYS.buddies, []);
  const candidates = [...registeredSeniors, ...sampleBuddies];
  const scoreBuddy = (buddy) => {
    let score = 0;
    if (buddy.state && student.state && buddy.state === student.state) score += 5;
    const languages = Array.isArray(buddy.language) ? buddy.language : String(buddy.language || "").split(",").map((item) => item.trim());
    const studentLanguage = (student.language || "").toLowerCase();
    if (studentLanguage && languages.some((language) => language.toLowerCase() === studentLanguage)) score += 4;
    const interests = buddy.interests || [];
    if (student.food && interests.some((interest) => interest.toLowerCase() === student.food.toLowerCase())) score += 2;
    if (student.dietary && interests.some((interest) => interest.toLowerCase().includes(student.dietary.toLowerCase()))) score += 1;
    return score;
  };
  const chosen = candidates.reduce((best, current) => scoreBuddy(current) > scoreBuddy(best) ? current : best, candidates[0]);
  return { ...chosen, match: Math.min(99, Math.round(74 + scoreBuddy(chosen) * 2)) };
}

function renderBuddy(buddy) {
  document.getElementById("buddy-name").textContent = buddy.name;
  document.querySelector(".buddy-role").textContent = `${buddy.year || "PGDM · 2nd year"} · ${buddy.state || "Mumbai"}`;
  document.querySelector(".buddy-note").textContent = `“${buddy.bio || "Looking forward to helping you settle in and find your place at WeSchool!"}”`;
  document.querySelector(".match-tag").textContent = `${buddy.match || 92}% match`;
  document.querySelector(".avatar-large").textContent = buddy.name.charAt(0).toUpperCase();
  document.querySelector(".tag-row").innerHTML = (Array.isArray(buddy.language) ? buddy.language : String(buddy.language || "English").split(",").map((item) => item.trim())).slice(0, 2).map((language) => `<span class="tag">${escapeHTML(language)}</span>`).join("") + '<span class="tag">Buddy</span>';
  document.getElementById("contact-buddy").onclick = () => {
    const contact = buddy.email || buddy.phone;
    if (contact) window.location.href = buddy.email ? `mailto:${encodeURIComponent(buddy.email)}?subject=${encodeURIComponent("Hello from your WeConnect buddy")}` : `tel:${buddy.phone.replace(/[^\d+]/g, "")}`;
    else showToast("Your buddy's contact details will be shared soon.");
  };
}

function cardMarkup(item, type) {
  const food = type === "food";
  const subtitle = food ? item.cuisine : item.subtitle;
  const category = food ? (item.category === "Tiffin" ? "Tiffin & local cooks" : "Restaurant") : item.category;
  const foodTraits = food ? `<div class="food-traits"><span>${escapeHTML(item.state)}</span><span>${escapeHTML(item.cuisineType)}</span><span>${escapeHTML(item.diets.join(" + "))}</span></div>` : "";
  const listingName = escapeHTML(item.name);
  return `<article class="listing-card">
    <button class="listing-card-trigger" type="button" data-listing-trigger data-listing-type="${type}" data-listing-name="${listingName}" aria-label="View details for ${listingName}">
    <div class="listing-visual ${food ? "food" : "service"}-art-${item.art}"><span class="listing-badge">${escapeHTML(item.badge)}</span><span class="listing-emoji" aria-hidden="true">${item.icon}</span></div>
    <div class="listing-body"><div class="listing-title-row"><h3>${escapeHTML(item.name)}</h3>${item.rating ? `<span class="rating">${item.rating}</span>` : ""}</div>
      <p class="listing-subtitle">${escapeHTML(subtitle)}</p>
      ${foodTraits}
      <div class="listing-detail"><span class="detail-icon">⌖</span>${escapeHTML(item.location)}</div>
      <div class="listing-detail"><span class="detail-icon">◷</span>${escapeHTML(item.hours)}</div>
    </div>
    </button>
    <div class="listing-footer"><a href="tel:${item.contact.replace(/[^\d+]/g, "")}" aria-label="Call ${listingName}">Call</a><span>${escapeHTML(category)}</span><button class="listing-details-button" type="button" data-listing-trigger data-listing-type="${type}" data-listing-name="${listingName}">Details ↗</button></div>
  </article>`;
}

const activeFilters = { food: "All", services: "All" };
const foodAttributes = { state: "", cuisineType: "", diet: "" };
function populateFoodFilters() {
  const filterDefinitions = [
    { id: "food-state-filter", key: "state", label: "All states" },
    { id: "food-cuisine-filter", key: "cuisineType", label: "All cuisines" },
    { id: "food-diet-filter", key: "diet", label: "Any food type", values: ["Veg", "Non-veg"] }
  ];
  filterDefinitions.forEach(({ id, key, label, values }) => {
    const select = document.getElementById(id);
    const options = values || [...new Set(foodPlaces.map((item) => item[key]))].sort();
    select.innerHTML = `<option value="">${label}</option>${options.map((value) => `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`).join("")}`;
  });
}
function renderDirectory(type) {
  const isFood = type === "food";
  const items = isFood ? foodPlaces : localServices;
  const query = document.getElementById(isFood ? "food-search" : "service-search").value.trim().toLowerCase();
  const filter = activeFilters[type];
  const matches = items.filter((item) => {
    const text = [item.name, item.category, item.cuisine, item.subtitle, item.location, item.badge, item.state, item.cuisineType, ...(item.diets || [])].filter(Boolean).join(" ").toLowerCase();
    const filterMatches = filter === "All" || (isFood ? (filter === "Tiffin" ? item.category === "Tiffin" : item.category === filter) : (filter === "Other" ? item.category === "Other" : item.category === filter));
    const attributesMatch = !isFood || (
      (!foodAttributes.state || item.state === foodAttributes.state) &&
      (!foodAttributes.cuisineType || item.cuisineType === foodAttributes.cuisineType) &&
      (!foodAttributes.diet || item.diets.includes(foodAttributes.diet))
    );
    return text.includes(query) && filterMatches && attributesMatch;
  });
  document.getElementById(isFood ? "food-list" : "service-list").innerHTML = matches.length ? matches.map((item) => cardMarkup(item, type)).join("") : `<div class="empty-state">No ${isFood ? "food spots" : "services"} match that search. Try a different keyword or category.</div>`;
  document.getElementById(isFood ? "food-count" : "service-count").textContent = isFood ? `${matches.length} ${matches.length === 1 ? "place" : "places"} to discover` : `${matches.length} helpful ${matches.length === 1 ? "spot" : "spots"}`;
}
function openListingDetails(type, name) {
  const listings = type === "food" ? foodPlaces : type === "services" ? localServices : [];
  const item = listings.find((listing) => listing.name === name);
  if (!item) return;

  const dialog = document.getElementById("listing-dialog");
  const title = document.getElementById("listing-dialog-title");
  const subtitle = document.getElementById("listing-dialog-subtitle");
  const content = document.getElementById("listing-dialog-content");
  const category = type === "food" ? (item.category === "Tiffin" ? "Tiffin & local cooks" : "Restaurant") : item.category;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}`;
  const services = item.services.map((service) => `<li>${escapeHTML(service)}</li>`).join("");
  const reviews = item.reviews.map((review) => {
    const stars = "★".repeat(Math.max(0, Math.min(5, Number(review.rating) || 0)));
    return `<article class="listing-review"><div class="review-heading"><strong>${escapeHTML(review.name)}</strong><span aria-label="${review.rating} out of 5 stars">${stars}</span></div><p>“${escapeHTML(review.text)}”</p></article>`;
  }).join("");

  title.textContent = item.name;
  subtitle.textContent = type === "food" ? `${item.cuisine} · ${category}` : item.subtitle;
  content.innerHTML = `
    <div class="listing-dialog-summary"><span class="dialog-rating">${escapeHTML(item.rating || "")}</span><span>${escapeHTML(item.hours)}</span></div>
    <div class="listing-dialog-info-grid">
      <section class="listing-dialog-info"><h3>Location</h3><p>${escapeHTML(item.address || item.location)}</p><a class="map-link" href="${mapUrl}" target="_blank" rel="noopener noreferrer">⌖ Open in Google Maps ↗</a></section>
      <section class="listing-dialog-info"><h3>Contact</h3><p>${escapeHTML(item.contact)}</p><a class="map-link" href="tel:${item.contact.replace(/[^\d+]/g, "")}">Call this listing ↗</a></section>
    </div>
    <section class="listing-dialog-section"><h3>Services offered</h3><ul>${services}</ul></section>
    <section class="listing-dialog-section"><h3>Customer reviews <span>· Sample reviews</span></h3><div class="listing-reviews">${reviews}</div></section>`;
  if (!dialog.open) dialog.showModal();
}
document.querySelectorAll("#food-list, #service-list").forEach((list) => list.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-listing-trigger]");
  if (trigger) openListingDetails(trigger.dataset.listingType, trigger.dataset.listingName);
}));
const listingDialog = document.getElementById("listing-dialog");
document.getElementById("listing-dialog-close").addEventListener("click", () => listingDialog.close());
listingDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") listingDialog.close();
});
listingDialog.addEventListener("click", (event) => {
  if (event.target === event.currentTarget) listingDialog.close();
});
document.getElementById("food-search").addEventListener("input", () => renderDirectory("food"));
document.getElementById("service-search").addEventListener("input", () => renderDirectory("services"));
[
  ["food-state-filter", "state"],
  ["food-cuisine-filter", "cuisineType"],
  ["food-diet-filter", "diet"]
].forEach(([id, key]) => document.getElementById(id).addEventListener("change", (event) => {
  foodAttributes[key] = event.currentTarget.value;
  renderDirectory("food");
}));
document.querySelectorAll("#food-filters, #service-filters").forEach((group) => group.addEventListener("click", (event) => {
  const chip = event.target.closest(".filter-chip");
  if (!chip) return;
  group.querySelectorAll(".filter-chip").forEach((item) => item.classList.toggle("active", item === chip));
  const type = group.id === "food-filters" ? "food" : "services";
  activeFilters[type] = chip.dataset.filter;
  renderDirectory(type);
}));

const joined = new Set(readStore(STORAGE_KEYS.joined, []));
const rsvps = new Set(readStore(STORAGE_KEYS.rsvps, []));
function renderCommunities() {
  document.getElementById("community-list").innerHTML = communities.map((community) => {
    const isJoined = joined.has(community.name);
    return `<article class="community-card">
      <button class="community-card-trigger" type="button" data-community-detail="circle" data-community-id="${escapeHTML(community.name)}" aria-label="Explore ${escapeHTML(community.name)}">
        <span class="community-emblem" style="background:${community.color}" aria-hidden="true">${community.icon}</span>
        <span class="community-card-copy"><span class="community-card-title">${escapeHTML(community.name)}</span><span class="community-card-description">${escapeHTML(community.description)}</span></span>
      </button>
      <div class="community-meta"><span>${community.members + (isJoined ? 1 : 0)} members</span><button class="join-button ${isJoined ? "joined" : ""}" type="button" data-community="${escapeHTML(community.name)}" aria-pressed="${isJoined}">${isJoined ? "Joined ✓" : "Join circle +"}</button></div>
    </article>`;
  }).join("");
}
function toggleCommunity(name) {
  if (!communities.some((community) => community.name === name)) return false;
  if (joined.has(name)) {
    joined.delete(name);
    showToast(`You left ${name}. You can join again any time.`);
  } else {
    joined.add(name);
    showToast(`You're in! Welcome to ${name}.`);
  }
  if (!writeStore(STORAGE_KEYS.joined, [...joined])) return false;
  renderCommunities();
  return true;
}
document.getElementById("community-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-community]");
  if (!button) return;
  toggleCommunity(button.dataset.community);
});

function renderEvents() {
  const upcoming = getUpcomingDates();
  const markup = (event, index) => `<article class="community-event">
    <button class="community-event-trigger" type="button" data-community-detail="event" data-community-id="${event.id}" aria-label="View details for ${escapeHTML(event.title)}">
      <span class="event-date ${event.color}"><strong>${upcoming[index].day}</strong><span>${upcoming[index].month}</span></span>
      <span class="event-detail"><span class="event-type ${event.color ? "event-purple" : ""}">${escapeHTML(event.type)}</span><span class="event-title">${escapeHTML(event.title)}</span><span class="event-place">${escapeHTML(event.place)}</span></span>
    </button>
    <button class="event-action" type="button" data-join="${event.id}" aria-label="RSVP to ${escapeHTML(event.title)}">↗</button>
  </article>`;
  document.getElementById("community-events").innerHTML = events.map(markup).join("");
  document.querySelectorAll(".upcoming-card .event-row").forEach((row, index) => {
    row.querySelector(".event-date strong").textContent = upcoming[index].day;
    row.querySelector(".event-date span").textContent = upcoming[index].month;
  });
  syncRsvpButtons();
}
const sampleStories = [
  { name: "Meera, Class of 2026", story: "My first week felt smaller after someone shared their lunch and a list of favourite spots with me." },
  { name: "Kabir, Class of 2027", story: "Found my people over chai. Turns out home can start with one very good conversation." }
];
function getUpcomingDates() {
  return [5, 9, 12, 16].map((daysAhead) => {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + daysAhead);
    return {
      day: String(date.getDate()),
      month: new Intl.DateTimeFormat("en", { month: "short" }).format(date).toUpperCase()
    };
  });
}
function renderStories() {
  const stories = readStore(STORAGE_KEYS.stories, sampleStories);
  document.getElementById("community-stories").innerHTML = stories.slice(0, 9).map((story, index) => `<article class="story-card"><button class="story-card-trigger" type="button" data-community-detail="story" data-community-id="${index}" aria-label="Read the story shared by ${escapeHTML(story.name)}"><span class="story-quote">“${escapeHTML(story.story)}”</span><span class="story-author"><strong>${escapeHTML(story.name)}</strong> · WeConnect</span><span class="story-read-more">Read story <span aria-hidden="true">↗</span></span></button></article>`).join("");
}
const communityDialog = document.getElementById("community-dialog");
function openCommunityDetails(type, id) {
  const title = document.getElementById("community-dialog-title");
  const kicker = document.getElementById("community-dialog-kicker");
  const intro = document.getElementById("community-dialog-intro");
  const content = document.getElementById("community-dialog-content");
  let heading;
  let label;
  let description;
  let details;

  if (type === "circle") {
    const circle = communities.find((item) => item.name === id);
    if (!circle) return;
    const isJoined = joined.has(circle.name);
    heading = circle.name;
    label = `${circle.state} · REGIONAL CIRCLE`;
    description = circle.welcome;
    details = `
      <div class="community-detail-stats">
        <div><span>From</span><strong>${escapeHTML(circle.state)}</strong></div>
        <div><span>Members</span><strong>${circle.members + (isJoined ? 1 : 0)} students</strong></div>
      </div>
      <section class="community-dialog-section community-next-meetup"><span class="eyebrow">NEXT COMMUNITY MEET-UP</span><h3>${escapeHTML(circle.meetup)}</h3></section>
      <section class="community-dialog-section"><h3>Things we do</h3><ul>${circle.activities.map((activity) => `<li>${escapeHTML(activity)}</li>`).join("")}</ul></section>
      <button class="button button-dark community-dialog-action" type="button" data-community-dialog-join="${escapeHTML(circle.name)}" aria-pressed="${isJoined}">${isJoined ? "Leave this circle" : "Join this circle"} <span aria-hidden="true">${isJoined ? "✓" : "＋"}</span></button>`;
  } else if (type === "event") {
    const eventIndex = events.findIndex((item) => item.id === id);
    const event = events[eventIndex];
    if (!event) return;
    const date = getUpcomingDates()[eventIndex];
    heading = event.title;
    label = `${event.type} · COMMUNITY EVENT`;
    description = event.description;
    details = `
      <div class="community-detail-stats">
        <div><span>When</span><strong>${date.day} ${date.month} · ${escapeHTML(event.place.split("·").pop().trim())}</strong></div>
        <div><span>Hosted by</span><strong>${escapeHTML(event.host)}</strong></div>
        <div><span>Demo RSVPs</span><strong>${event.attendees} students</strong></div>
      </div>
      <section class="community-dialog-section"><h3>What to expect</h3><ul>${event.agenda.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul></section>
      <button class="button button-dark community-dialog-action" type="button" data-community-dialog-rsvp="${event.id}" aria-pressed="${rsvps.has(event.id)}">${rsvps.has(event.id) ? "Cancel RSVP" : "Save me a spot"} <span aria-hidden="true">${rsvps.has(event.id) ? "✓" : "↗"}</span></button>`;
  } else if (type === "story") {
    const story = readStore(STORAGE_KEYS.stories, sampleStories).slice(0, 9)[Number(id)];
    if (!story) return;
    heading = story.name;
    label = "A STORY FROM YOUR COMMUNITY";
    description = "A little moment from a fellow student's WeConnect journey.";
    details = `<blockquote class="community-full-story">“${escapeHTML(story.story)}”</blockquote><div class="community-story-credit">Shared by <strong>${escapeHTML(story.name)}</strong></div>`;
  } else {
    return;
  }

  title.textContent = heading;
  kicker.textContent = label;
  intro.textContent = description;
  content.innerHTML = details;
  if (!communityDialog.open) communityDialog.showModal();
}
document.body.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-community-detail]");
  if (trigger) openCommunityDetails(trigger.dataset.communityDetail, trigger.dataset.communityId);

  const join = event.target.closest("[data-community-dialog-join]");
  if (join && toggleCommunity(join.dataset.communityDialogJoin)) {
    openCommunityDetails("circle", join.dataset.communityDialogJoin);
  }

  const rsvp = event.target.closest("[data-community-dialog-rsvp]");
  if (rsvp) {
    const eventId = rsvp.dataset.communityDialogRsvp;
    if (rsvps.has(eventId)) {
      rsvps.delete(eventId);
    } else {
      rsvps.add(eventId);
    }
    if (!writeStore(STORAGE_KEYS.rsvps, [...rsvps])) return;
    syncRsvpButtons();
    openCommunityDetails("event", eventId);
    showToast(rsvps.has(eventId) ? "Your RSVP is saved. We saved you a spot!" : "Your RSVP was cancelled.");
  }
});
document.getElementById("community-dialog-close").addEventListener("click", () => communityDialog.close());
communityDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") communityDialog.close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && communityDialog.open) communityDialog.close();
});
communityDialog.addEventListener("click", (event) => {
  if (event.target === event.currentTarget) communityDialog.close();
});
function syncRsvpButtons() {
  document.querySelectorAll("[data-join]").forEach((button) => {
    const event = events.find((item) => item.id === button.dataset.join);
    const isJoined = rsvps.has(button.dataset.join);
    button.textContent = isJoined ? "✓" : "↗";
    button.classList.toggle("rsvp-joined", isJoined);
    button.setAttribute("aria-pressed", String(isJoined));
    button.setAttribute("aria-label", `${isJoined ? "Cancel RSVP for" : "RSVP to"} ${event ? event.title : "event"}`);
  });
}
document.body.addEventListener("click", (event) => {
  const button = event.target.closest("[data-join]");
  if (!button) return;
  const eventId = button.dataset.join;
  if (rsvps.has(eventId)) {
    rsvps.delete(eventId);
  } else {
    rsvps.add(eventId);
  }
  if (!writeStore(STORAGE_KEYS.rsvps, [...rsvps])) return;
  syncRsvpButtons();
  showToast(rsvps.has(eventId) ? "Your RSVP is saved. We saved you a spot!" : "Your RSVP was cancelled.");
});
document.getElementById("share-story").addEventListener("click", () => {
  const story = window.prompt("What's one thing you'd like to share with the WeConnect community?");
  if (!story || !story.trim()) return;
  const student = readStore(STORAGE_KEYS.student, null);
  const stories = readStore(STORAGE_KEYS.stories, []);
  stories.unshift({ name: student ? `${student.name}, New student` : "A WeConnect student", story: story.trim() });
  if (writeStore(STORAGE_KEYS.stories, stories)) {
    renderStories();
    showToast("Thanks for sharing a little piece of your story!");
  }
});

document.querySelectorAll(".form-tab").forEach((tab) => tab.addEventListener("click", () => {
  const senior = tab.dataset.form === "senior";
  document.querySelectorAll(".form-tab").forEach((item) => item.classList.toggle("active", item === tab));
  document.getElementById("student-form").classList.toggle("hidden", senior);
  document.getElementById("senior-form").classList.toggle("hidden", !senior);
}));
document.getElementById("student-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const student = Object.fromEntries(new FormData(event.currentTarget).entries());
  if (!writeStore(STORAGE_KEYS.student, student)) return;
  writeStore(STORAGE_KEYS.auth, { email: student.email.toLowerCase(), name: student.name });
  renderBuddy(chooseBuddy(student));
  showWorkspace(student.name);
  showToast(`Welcome, ${student.name.split(" ")[0]}! We found a buddy for you.`);
});
document.getElementById("senior-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.currentTarget).entries());
  const newSenior = {
    name: values.name,
    email: values.email,
    phone: values.phone,
    state: values.state,
    language: values.language.split(",").map((item) => item.trim()).filter(Boolean),
    interests: [],
    bio: values.background,
    year: "PGDM · 2nd year"
  };
  const seniors = readStore(STORAGE_KEYS.buddies, []);
  seniors.unshift(newSenior);
  if (!writeStore(STORAGE_KEYS.buddies, seniors)) return;
  writeStore(STORAGE_KEYS.auth, { email: newSenior.email.toLowerCase(), name: newSenior.name });
  showWorkspace(newSenior.name, "registration");
  showToast(`Thanks, ${newSenior.name.split(" ")[0]}! You're on the buddy list.`);
  event.currentTarget.reset();
});

function initialize() {
  document.getElementById("today-date").textContent = new Intl.DateTimeFormat("en", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date()).toUpperCase();
  populateFoodFilters();
  renderDirectory("food");
  renderDirectory("services");
  renderCommunities();
  renderStories();
  renderEvents();
  const session = readStore(STORAGE_KEYS.auth, null);
  const savedStudent = readStore(STORAGE_KEYS.student, null);
  const student = session && savedStudent && session.email === savedStudent.email.toLowerCase() ? savedStudent : null;
  if (student) {
    renderBuddy(chooseBuddy(student));
  } else {
    renderBuddy({ ...sampleBuddies[0], match: 92 });
  }
  if (session) {
    const initialView = location.hash.slice(1);
    showWorkspace(session.name, viewNames[initialView] ? initialView : "dashboard");
  } else {
    document.getElementById("landing-page").classList.remove("hidden");
    document.getElementById("app-shell").classList.add("hidden");
  }
}

initialize();

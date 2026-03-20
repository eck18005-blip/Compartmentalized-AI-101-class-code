  // ---- LEARNING OUTCOMES ----
  function toggleOutcome(el) {
    el.classList.toggle('open');
    const dropdown = el.nextElementSibling;
    dropdown.classList.toggle('show');
}

// ---- MISSION ALIGNMENT ACCORDION ----
let activeAccordionId = null;

document.querySelectorAll('.acc-item').forEach(function(item) {
    item.addEventListener('click', function() {
        const id = item.getAttribute('data-id');
        activeAccordionId = (activeAccordionId === id) ? null : id;
        updateAccordion();
    });
});

function updateAccordion() {
    document.querySelectorAll('.acc-item').forEach(function(item) {
        const isActive = item.getAttribute('data-id') === activeAccordionId;
        item.classList.toggle('active', isActive);
    });
}

// ---- INSTRUCTIONAL TEAM ----
function selectInstructor(id) {
    document.querySelectorAll('.photo-card.small').forEach(function(card) {
        card.classList.remove('active-card');
    });
    const selected = document.getElementById('card-' + id);
    if (selected) selected.classList.add('active-card');
}

window.addEventListener('load', function() {
    selectInstructor('jonathan');
});

// ---- TOAST ----
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(function() {
        toast.classList.add('fade-out');
        setTimeout(function() { toast.remove(); }, 300);
    }, 3000);
}

// ---- REGISTRATION ----
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbynnt2MA1E48GTiGzBLHwAqipWmsClRGcDBTn4nMjmc2ditraegeL69nLndKa-sLe0O2w/exec';

document.getElementById('submit-names-btn').addEventListener('click', async function() {
    const firstEl    = document.getElementById('first-name');
    const lastEl     = document.getElementById('last-name');
    const emailEl    = document.getElementById('reg-email');
    const semesterEl = document.getElementById('semester-select');

    const firstName = firstEl.value.trim();
    const lastName  = lastEl.value.trim();
    const email     = emailEl.value.trim();
    const semester  = semesterEl.value;

    // Clear previous errors
    [firstEl, lastEl, emailEl, semesterEl].forEach(function(el) {
        el.classList.remove('field-error');
    });

    // Validate — highlight any empty field in red
    let hasError = false;
    if (!firstName)  { firstEl.classList.add('field-error');    hasError = true; }
    if (!lastName)   { lastEl.classList.add('field-error');      hasError = true; }
    if (!email)      { emailEl.classList.add('field-error');     hasError = true; }
    if (!semester)   { semesterEl.classList.add('field-error');  hasError = true; }

    if (hasError) return;

    if (!navigator.onLine) {
        showToast("No internet connection. Registration requires internet access.");
        return;
    }

    const btn = document.getElementById('submit-names-btn');
    btn.innerText = "Sending...";
    btn.disabled = true;

    try {
        await fetch(APPS_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ firstName, lastName, email, semester })
        });

        // Show thank-you message
        document.getElementById('reg-form-inner').style.display = 'none';

        document.getElementById('ty-headline').textContent =
            'Thank you, ' + firstName + ' ' + lastName + '!';

        document.getElementById('ty-body').innerHTML =
            'You have expressed interest in taking the AI 101 class during the <strong>' + semester + '</strong> semester. ' +
            'You will be notified at <strong>' + email + '</strong> before being officially registered for the course.';

        document.getElementById('reg-thankyou').style.display = 'flex';

    } catch (err) {
        showToast("Something went wrong. Please check your internet and try again.");
        btn.innerText = "Submit";
        btn.disabled = false;
    }
});

// Clear red highlight when user starts typing/selecting
['first-name', 'last-name', 'reg-email', 'semester-select'].forEach(function(id) {
    document.getElementById(id).addEventListener('input', function() {
        this.classList.remove('field-error');
    });
    document.getElementById(id).addEventListener('change', function() {
        this.classList.remove('field-error');
    });
});



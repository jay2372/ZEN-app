// Navigation between screens
function navTo(screenId) {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  // Show target screen
  document.getElementById('screen-' + screenId).classList.add('active');

  // Update Bottom Nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Find the clicked nav item and active it
  const navItems = document.querySelectorAll('.nav-item');
  if(screenId === 'home') navItems[0].classList.add('active');
  if(screenId === 'sounds') navItems[1].classList.add('active');
  if(screenId === 'stats') navItems[2].classList.add('active');
}

// Sleep Mood Logic (Bonus feature)
function openMood() {
  document.getElementById('mood-overlay').classList.remove('hidden');
}

function closeMood() {
  document.getElementById('mood-overlay').classList.add('hidden');
  // Optional: Start sleep timer logic here after mood is confirmed
  alert("Sleep initiated. Sweet dreams! 🌙");
}

let currentMood = null;
function selectMood(mood, element) {
  currentMood = mood;
  // Remove selected class from all mood buttons
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.classList.remove('selected');
  });
  // Add selected to clicked button
  element.classList.add('selected');
  // Show confirm button
  document.getElementById('confirm-mood-btn').classList.remove('hidden');
}

// Timer buttons handling
document.querySelectorAll('.timer-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const parentOptions = e.target.closest('.timer-options');
    parentOptions.querySelectorAll('.timer-btn').forEach(tBtn => {
      tBtn.classList.remove('active');
    });
    e.target.classList.add('active');
  });
});

// Sound / Story selection
document.querySelectorAll('.story-card').forEach(card => {
  card.addEventListener('click', function(e) {
    document.querySelectorAll('.story-card').forEach(sc => {
      sc.classList.remove('active');
      sc.classList.remove('glow');
    });
    const target = e.target.closest('.story-card');
    target.classList.add('active');
    target.classList.add('glow');
  });
});

// Intro Screen Logic
window.addEventListener('load', () => {
  setTimeout(() => {
    const intro = document.getElementById('intro-screen');
    if (intro) {
      intro.classList.add('fade-out');
    }
  }, 2500); // Wait 2.5 seconds before fading out
});

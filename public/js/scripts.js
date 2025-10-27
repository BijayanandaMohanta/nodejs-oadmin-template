// Apply theme immediately to prevent flicker
(function() {
  const currentTheme = getCookie('theme') || 'light';
  if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme');
    // Update toggle icon immediately
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');
    if (sunIcon && moonIcon) {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'inline';
    }
  }
})();

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}

document.addEventListener('DOMContentLoaded', function() {
  // Hide loader when page is fully loaded
  const loader = document.getElementById('loader');
  if (loader) {
    // Ensure loader shows for at least 1 second
    setTimeout(() => {
      loader.style.display = 'none';
    }, 1000);
  }

  // Dark mode functionality
  const darkModeToggle = document.getElementById('darkModeToggle');
  const body = document.body;

  // Get initial theme from cookie or default to light
  const currentTheme = getCookie('theme') || 'light';
  setTheme(currentTheme);

  // Set toggle state based on current theme
  if (darkModeToggle) {
    darkModeToggle.checked = currentTheme === 'dark';
  }

  // Toggle theme on switch change
  if (darkModeToggle) {
    darkModeToggle.addEventListener('change', function() {
      const newTheme = this.checked ? 'dark' : 'light';
      setTheme(newTheme);

      // Save to cookie
      fetch('/toggle-theme', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ theme: newTheme })
      });
    });
  }

  function setTheme(theme) {
    if (theme === 'dark') {
      body.classList.add('dark-theme');
      // Update toggle icon
      const sunIcon = document.getElementById('sunIcon');
      const moonIcon = document.getElementById('moonIcon');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'inline';
      }
      const allTables = document.querySelectorAll(".table");
      allTables.forEach((table) => {
        table.classList.add("table-dark");
      });
    } else {
      body.classList.remove('dark-theme');
      // Update toggle icon
      const sunIcon = document.getElementById('sunIcon');
      const moonIcon = document.getElementById('moonIcon');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = 'inline';
        moonIcon.style.display = 'none';
      }
      const allTables = document.querySelectorAll(".table");
      allTables.forEach((table) => {
        table.classList.remove("table-dark");
      });
    }
  }

  // Sidebar collapse functionality
  const collapseToggles = document.querySelectorAll('[data-bs-toggle="collapse"]');
  collapseToggles.forEach(toggle => {
    // Set initial state - chevron should point right when collapsed
    if (toggle.classList.contains('collapsed')) {
      const chevron = toggle.querySelector('.chevron-icon');
      if (chevron) {
        chevron.style.transform = 'rotate(0deg)';
      }
    }

    toggle.addEventListener('click', function() {
      const chevron = this.querySelector('.chevron-icon');
      if (chevron) {
        setTimeout(() => {
          if (this.classList.contains('collapsed')) {
            chevron.style.transform = 'rotate(0deg)'; // Point right when collapsed
          } else {
            chevron.style.transform = 'rotate(90deg)'; // Point down when expanded
          }
        }, 10);
      }
    });
  });

});

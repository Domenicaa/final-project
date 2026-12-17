//splash window
const splash = document.querySelector('.splash');
const closeSplash = document.querySelector('#close-splash');

if (splash && closeSplash) {
  if (sessionStorage.getItem('worth-the-bite-splash-dismissed') === 'true') {
    splash.remove();
  } else {
    closeSplash.addEventListener('click', () => {
      sessionStorage.setItem('worth-the-bite-splash-dismissed', 'true');
      splash.classList.add('display-none');
    });
  }
}

//form
const ratingDialog = document.querySelector('#rating-dialog');
const openRating = document.querySelector('#open-rating');
const closeRating = document.querySelector('#close-rating');

if (ratingDialog && openRating && closeRating) {
  openRating.addEventListener('click', () => {
    ratingDialog.showModal();
  });

  closeRating.addEventListener('click', () => {
    ratingDialog.close();
  });
}
const cuisineSelect = document.querySelector('#cuisine');
const otherCuisineField = document.querySelector('#other-cuisine-field');
const otherCuisineInput = document.querySelector('#other-cuisine');

if (cuisineSelect && otherCuisineField && otherCuisineInput) {
  function updateOtherCuisine() {
    const showOther = cuisineSelect.value === 'Other';

    otherCuisineField.hidden = !showOther;
    otherCuisineInput.disabled = !showOther;
    otherCuisineInput.required = showOther;
  }

  cuisineSelect.addEventListener('change', updateOtherCuisine);
  updateOtherCuisine();
}

// Controls for browsing the restaurant archive
const restaurantSearch = document.querySelector('#restaurant-search');
const cuisineFilter = document.querySelector('#filter-cuisine');
const locationFilter = document.querySelector('#filter-location');
const noFilterResults = document.querySelector('#no-filter-results');
const restaurantCards = document.querySelectorAll('.restaurant-card');

if (restaurantSearch && cuisineFilter && locationFilter && noFilterResults) {
  function normalizeFilterText(value) {
    return (value ?? '').trim().toLowerCase();
  }

  // Build the dropdown options from the saved reviews.
  function populateFilter(select, field) {
    const options = new Map();

    for (const card of restaurantCards) {
      const label = card.dataset[field]?.trim();
      if (label) {
        options.set(normalizeFilterText(label), label);
      }
    }

    const sortedOptions = [...options].sort((a, b) => a[1].localeCompare(b[1]));

    for (const [value, label] of sortedOptions) {
      select.add(new Option(label, value));
    }
  }

  function filterRestaurants() {
    const search = normalizeFilterText(restaurantSearch.value);
    let visibleCount = 0;

    for (const card of restaurantCards) {
      const matchesSearch =
        normalizeFilterText(card.dataset.name).includes(search) ||
        normalizeFilterText(card.dataset.dish).includes(search);

      const matchesCuisine =
        !cuisineFilter.value ||
        normalizeFilterText(card.dataset.cuisine) === cuisineFilter.value;

      const matchesLocation =
        !locationFilter.value ||
        normalizeFilterText(card.dataset.location) === locationFilter.value;

      const showCard = matchesSearch && matchesCuisine && matchesLocation;
      card.hidden = !showCard;

      if (showCard) {
        visibleCount++;
      }
    }

    noFilterResults.hidden = visibleCount > 0 || restaurantCards.length === 0;
  }

  populateFilter(cuisineFilter, 'cuisine');
  populateFilter(locationFilter, 'location');

  restaurantSearch.addEventListener('input', filterRestaurants);
  cuisineFilter.addEventListener('change', filterRestaurants);
  locationFilter.addEventListener('change', filterRestaurants);
  filterRestaurants();
}

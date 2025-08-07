// get the details-panel elements
const detailsInsert = document.getElementById('detailsInsert');
const closeDetails = document.getElementById('closeDetails');
const year = document.getElementById('year');
const title = document.getElementById('title');

function showDetails() {
  // copy event details to detail panel
  const eventDetails = this.querySelector('.event-details');
  const eventYear = this.querySelector('.event-year');
  const eventTitle = this.querySelector('.event-title');
  
  detailsInsert.innerHTML = eventDetails.innerHTML;
  year.innerHTML = eventYear.innerHTML;
  title.innerHTML = eventTitle.innerHTML;
  
  document.body.classList.add('opened');
}

const events = document.querySelectorAll('.event');
events.forEach((event) => {
  event.addEventListener('click', showDetails);
});

closeDetails.addEventListener('click', () => {
  document.body.classList.remove('opened');
});
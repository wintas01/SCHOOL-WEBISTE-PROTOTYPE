/* Client-side search for the locally published admission records. */
(() => {
  'use strict';

  const form = document.querySelector('#admission-search-form');
  if (!form) return;

  const programmeInput = document.querySelector('#admission-programme-value');
  const nameInput = document.querySelector('#candidate-name');
  const sessionSelect = document.querySelector('#admission-session');
  const status = document.querySelector('#admission-search-status');
  const count = document.querySelector('#admission-results-count');
  const resultsBody = document.querySelector('#admission-results-body');
  const programmeButtons = Array.from(document.querySelectorAll('.admission-programme'));
  const recordsLoaded = Array.isArray(window.CRESTFIELD_ADMISSION_RECORDS);
  const records = recordsLoaded ? window.CRESTFIELD_ADMISSION_RECORDS : [];
  let searchTimer = 0;

  const normalise = value => String(value ?? '').trim().toLocaleLowerCase();
  const selectedProgramme = () => programmeInput.value;

  function updateSessions() {
    const currentSession = sessionSelect.value;
    const sessions = [...new Set(records
      .filter(record => record && record.programme === selectedProgramme() && typeof record.session === 'string')
      .map(record => record.session.trim())
      .filter(Boolean))]
      .sort((a, b) => b.localeCompare(a, undefined, {numeric: true}));

    sessionSelect.replaceChildren(new Option('All sessions', ''));
    sessions.forEach(session => sessionSelect.add(new Option(session, session)));
    if (sessions.includes(currentSession)) sessionSelect.value = currentSession;
  }

  function renderResults(matches, query) {
    resultsBody.replaceChildren();
    count.textContent = `${matches.length} ${matches.length === 1 ? 'candidate' : 'candidates'}`;

    if (!matches.length) {
      const row = document.createElement('tr');
      row.className = 'admission-empty-row';
      const cell = document.createElement('td');
      cell.colSpan = 4;
      cell.textContent = records.length
        ? `No ${selectedProgramme()} admission record matches “${query}”${sessionSelect.value ? ` for ${sessionSelect.value}` : ''}. Check the spelling or choose another session.`
        : recordsLoaded
          ? 'No candidate records have been published here yet. Please check back after the university adds the approved admission list.'
          : 'Admission records could not be loaded. Refresh the page or contact the university.';
      row.append(cell);
      resultsBody.append(row);
      status.textContent = records.length
        ? 'No matching candidate records found.'
        : recordsLoaded
          ? 'The search is ready, but the candidate admission list has not been added yet.'
          : 'Admission records could not be loaded. Refresh the page or contact the university.';
      return;
    }

    const fragment = document.createDocumentFragment();
    matches.forEach((record, index) => {
      const row = document.createElement('tr');
      [String(index + 1), record.name.trim(), record.course.trim(), record.dateAdmitted.trim()].forEach(value => {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.append(cell);
      });
      fragment.append(row);
    });
    resultsBody.append(fragment);
    status.textContent = 'Matching admission records are shown below.';
  }

  function search() {
    window.clearTimeout(searchTimer);
    const query = nameInput.value.trim();

    if (query.length < 2) {
      resultsBody.replaceChildren();
      count.textContent = '';
      status.textContent = records.length
        ? 'Enter at least two letters of your name to search the selected programme.'
        : recordsLoaded
          ? 'The search is ready, but the candidate admission list has not been added yet.'
          : 'Admission records could not be loaded. Refresh the page or contact the university.';
      return;
    }

    const needle = normalise(query);
    const matches = records.filter(record =>
      record &&
      record.programme === selectedProgramme() &&
      typeof record.name === 'string' &&
      typeof record.course === 'string' &&
      typeof record.dateAdmitted === 'string' &&
      typeof record.session === 'string' &&
      normalise(record.name).includes(needle) &&
      (!sessionSelect.value || record.session === sessionSelect.value)
    );
    renderResults(matches, query);
  }

  function scheduleSearch() {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(search, 180);
  }

  programmeButtons.forEach(button => {
    button.addEventListener('click', () => {
      programmeButtons.forEach(option => {
        const isSelected = option === button;
        option.classList.toggle('is-active', isSelected);
        option.setAttribute('aria-pressed', String(isSelected));
      });
      programmeInput.value = button.dataset.programme;
      updateSessions();
      search();
    });
  });

  nameInput.addEventListener('input', scheduleSearch);
  sessionSelect.addEventListener('change', search);
  form.addEventListener('submit', event => {
    event.preventDefault();
    search();
  });

  updateSessions();
  search();
})();

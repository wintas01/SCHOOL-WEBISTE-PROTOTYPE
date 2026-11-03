/* Demonstration-only transcript request form interactions. */
(() => {
  'use strict';
  const form = document.querySelector('#transcript-request-form');
  const department = document.querySelector('#transcript-department');
  const entryMode = document.querySelector('#transcript-entry-mode');
  const status = document.querySelector('#transcript-form-status');
  const parameters = new URLSearchParams(window.location.search);
  const requestedPathway = parameters.get('pathway');
  const pathwayDetails = {
    Undergraduate: '',
    JUPEB: 'JUPEB',
    IJMB: 'IJMB',
    'Continuing Education': 'Continuing Education (ICEP)'
  };
  if (entryMode && pathwayDetails[requestedPathway]) entryMode.value = pathwayDetails[requestedPathway];

  if (department) {
    const normalize = value => value.toLocaleUpperCase().replace(/&/g, 'AND').replace(/[^A-Z0-9]/g, '');
    const requestedDepartment = parameters.get('programme');
    const matchingDepartment = Array.from(department.options).find(option => normalize(option.value) === normalize(requestedDepartment || ''));
    if (matchingDepartment) department.value = matchingDepartment.value;
  }

  if (form && status) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      status.textContent = 'This is a website preview. No transcript order was submitted, no card was charged and no personal information was saved.';
    });
  }
})();

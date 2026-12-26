(function () {
  'use strict';
  const T = window.IncidentTriage;
  const form = document.getElementById('incident-form');
  const matrixBody = document.getElementById('matrix-body');
  const errorsBox = document.getElementById('form-errors');
  const emptyResult = document.getElementById('empty-result');
  const filledResult = document.getElementById('filled-result');
  const resultCard = document.getElementById('result-card');
  const currentMatrix = T.cloneMatrix(T.DEFAULT_MATRIX);
  let lastIncident = null;

  const scopeLabels = { um: 'Um serviço', varios: 'Vários serviços', amplo: 'Abrangente' };
  const priorityCellClass = value => `cell-${value}`;

  function makeCell(impact, urgency) {
    const cell = document.createElement('td');
    const select = document.createElement('select');
    select.className = 'matrix-select';
    select.setAttribute('aria-label', `Prioridade para impacto ${T.IMPACT_LABELS[impact]} e urgência ${T.URGENCY_LABELS[urgency]}`);
    select.dataset.impact = impact;
    select.dataset.urgency = urgency;
    for (const priority of T.PRIORITIES) {
      const option = document.createElement('option');
      option.value = priority;
      option.textContent = priority;
      select.appendChild(option);
    }
    select.value = currentMatrix[impact][urgency];
    cell.classList.add(priorityCellClass(select.value));
    select.addEventListener('change', () => {
      // Values are restricted to enums; no user text is inserted as markup.
      currentMatrix[impact][urgency] = select.value;
      cell.className = priorityCellClass(select.value);
      if (lastIncident) showResult(lastIncident);
    });
    cell.appendChild(select);
    return cell;
  }

  function renderMatrix() {
    matrixBody.replaceChildren();
    for (const impact of T.IMPACTS) {
      const row = document.createElement('tr');
      const heading = document.createElement('th');
      heading.scope = 'row';
      heading.textContent = T.IMPACT_LABELS[impact];
      row.appendChild(heading);
      for (const urgency of T.URGENCIES) row.appendChild(makeCell(impact, urgency));
      matrixBody.appendChild(row);
    }
  }

  function updateCounter(inputId, counterId, max) {
    const input = document.getElementById(inputId);
    const counter = document.getElementById(counterId);
    counter.textContent = `${input.value.length} / ${max}`;
  }

  function readIncident() {
    return {
      title: document.getElementById('title').value,
      description: document.getElementById('description').value,
      scope: document.getElementById('scope').value,
      impact: form.elements.impact.value,
      urgency: form.elements.urgency.value
    };
  }

  function showErrors(errors) {
    errorsBox.replaceChildren();
    const list = document.createElement('ul');
    for (const message of errors) {
      const item = document.createElement('li');
      item.textContent = message;
      list.appendChild(item);
    }
    errorsBox.appendChild(list);
    errorsBox.hidden = errors.length === 0;
  }

  function showResult(incident) {
    const priority = T.calculatePriority(incident.impact, incident.urgency, currentMatrix);
    document.getElementById('priority-value').textContent = priority;
    document.getElementById('priority-name').textContent = T.PRIORITY_LABELS[priority];
    document.getElementById('result-impact').textContent = T.IMPACT_LABELS[incident.impact];
    document.getElementById('result-urgency').textContent = T.URGENCY_LABELS[incident.urgency];
    document.getElementById('result-scope').textContent = scopeLabels[incident.scope];
    document.getElementById('guidance-text').textContent = T.getGuidance(incident.impact, incident.urgency, priority, incident.scope);
    emptyResult.hidden = true;
    filledResult.hidden = false;
    resultCard.classList.remove('priority-P1', 'priority-P2', 'priority-P3', 'priority-P4');
    resultCard.classList.add(`priority-${priority}`);
    lastIncident = incident;
  }

  document.getElementById('title').addEventListener('input', () => updateCounter('title', 'title-count', 100));
  document.getElementById('description').addEventListener('input', () => updateCounter('description', 'description-count', 500));

  form.addEventListener('submit', event => {
    event.preventDefault();
    const candidate = readIncident();
    const validation = T.validateIncident(candidate);
    if (!validation.valid) {
      showErrors(validation.errors);
      const firstInvalid = !candidate.title.trim() || candidate.title.length > 100
        ? document.getElementById('title')
        : !candidate.description.trim() || candidate.description.length > 500
          ? document.getElementById('description')
          : !candidate.scope ? document.getElementById('scope')
            : !candidate.impact ? form.querySelector('[name="impact"]')
              : form.querySelector('[name="urgency"]');
      firstInvalid.focus();
      return;
    }
    showErrors([]);
    showResult(candidate);
  });

  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      updateCounter('title', 'title-count', 100);
      updateCounter('description', 'description-count', 500);
      showErrors([]);
      lastIncident = null;
      emptyResult.hidden = false;
      filledResult.hidden = true;
      resultCard.classList.remove('priority-P1', 'priority-P2', 'priority-P3', 'priority-P4');
    }, 0);
  });

  document.getElementById('reset-matrix').addEventListener('click', () => {
    for (const impact of T.IMPACTS) {
      for (const urgency of T.URGENCIES) currentMatrix[impact][urgency] = T.DEFAULT_MATRIX[impact][urgency];
    }
    renderMatrix();
    if (lastIncident) showResult(lastIncident);
  });

  renderMatrix();
})();

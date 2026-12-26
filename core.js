(function (root) {
  'use strict';

  const IMPACTS = ['critico', 'alto', 'medio', 'baixo'];
  const URGENCIES = ['imediata', 'alta', 'normal', 'baixa'];
  const PRIORITIES = ['P1', 'P2', 'P3', 'P4'];

  // Matriz de exemplo educativo; deve ser adaptada à política da organização.
  const DEFAULT_MATRIX = Object.freeze({
    critico: Object.freeze({ imediata: 'P1', alta: 'P1', normal: 'P2', baixa: 'P2' }),
    alto: Object.freeze({ imediata: 'P1', alta: 'P2', normal: 'P2', baixa: 'P3' }),
    medio: Object.freeze({ imediata: 'P2', alta: 'P2', normal: 'P3', baixa: 'P3' }),
    baixo: Object.freeze({ imediata: 'P3', alta: 'P3', normal: 'P4', baixa: 'P4' })
  });

  const IMPACT_LABELS = Object.freeze({
    critico: 'Crítico', alto: 'Alto', medio: 'Moderado', baixo: 'Baixo'
  });
  const URGENCY_LABELS = Object.freeze({
    imediata: 'Imediata', alta: 'Alta', normal: 'Normal', baixa: 'Baixa'
  });
  const PRIORITY_LABELS = Object.freeze({
    P1: 'Crítica', P2: 'Alta', P3: 'Média', P4: 'Baixa'
  });

  function cloneMatrix(matrix) {
    return Object.fromEntries(IMPACTS.map(impact => [
      impact,
      Object.fromEntries(URGENCIES.map(urgency => [urgency, matrix[impact][urgency]]))
    ]));
  }

  function validateMatrix(matrix) {
    if (!matrix || typeof matrix !== 'object') return { valid: false, error: 'Matriz ausente.' };
    for (const impact of IMPACTS) {
      if (!matrix[impact] || typeof matrix[impact] !== 'object') {
        return { valid: false, error: `Linha de impacto inválida: ${impact}.` };
      }
      for (const urgency of URGENCIES) {
        if (!PRIORITIES.includes(matrix[impact][urgency])) {
          return { valid: false, error: `Prioridade inválida em ${impact}/${urgency}.` };
        }
      }
    }
    return { valid: true, error: '' };
  }

  function calculatePriority(impact, urgency, matrix = DEFAULT_MATRIX) {
    if (!IMPACTS.includes(impact)) throw new Error('Impacto inválido.');
    if (!URGENCIES.includes(urgency)) throw new Error('Urgência inválida.');
    const validation = validateMatrix(matrix);
    if (!validation.valid) throw new Error(validation.error);
    return matrix[impact][urgency];
  }

  function validateIncident(values) {
    const errors = [];
    const title = typeof values.title === 'string' ? values.title.trim() : '';
    const description = typeof values.description === 'string' ? values.description.trim() : '';
    if (!title) errors.push('Informe um resumo do incidente.');
    if (title.length > 100) errors.push('O resumo deve ter no máximo 100 caracteres.');
    if (!description) errors.push('Descreva brevemente o que foi observado.');
    if (description.length > 500) errors.push('A descrição deve ter no máximo 500 caracteres.');
    if (!IMPACTS.includes(values.impact)) errors.push('Selecione um nível de impacto válido.');
    if (!URGENCIES.includes(values.urgency)) errors.push('Selecione um nível de urgência válido.');
    if (!['um', 'varios', 'amplo'].includes(values.scope)) errors.push('Selecione a abrangência afetada.');
    return { valid: errors.length === 0, errors, title, description };
  }

  function getGuidance(impact, urgency, priority, scope) {
    const guidance = {
      P1: 'Trate como prioridade máxima no fluxo de atendimento definido pela organização e comunique as áreas responsáveis conforme os canais autorizados.',
      P2: 'Dê tratamento prioritário, confirme o escopo e acompanhe a evolução até haver um próximo passo claro.',
      P3: 'Organize o atendimento conforme a fila e o prazo acordado; reavalie se o impacto ou a urgência mudar.',
      P4: 'Registre e acompanhe conforme o fluxo normal; reavalie diante de novas evidências.'
    };
    const scopeNote = scope === 'amplo'
      ? ' A abrangência foi marcada como ampla: valide quantas pessoas ou serviços foram afetados.'
      : scope === 'varios'
        ? ' Há mais de um grupo afetado: confirme o alcance antes de escalar.'
        : '';
    return `${guidance[priority]}${scopeNote} A classificação é uma estimativa educativa baseada apenas nas opções selecionadas.`;
  }

  const api = {
    IMPACTS, URGENCIES, PRIORITIES, DEFAULT_MATRIX,
    IMPACT_LABELS, URGENCY_LABELS, PRIORITY_LABELS,
    cloneMatrix, validateMatrix, calculatePriority, validateIncident, getGuidance
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.IncidentTriage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

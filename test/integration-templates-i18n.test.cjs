/**
 * Credential copy translated by the current connection form stays aligned.
 *
 * ServiceConnections uses integrations.templates.<id>.secretLabel/secretHelp
 * with the template's current copy as its fallback. Newer templates keep that
 * fallback; the blank custom template and generic token labels already use
 * upstream translations.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const { INTEGRATION_TEMPLATES } = require('./load-ts.cjs')('src/shared/integrations.ts');
const templates = JSON.parse(readFileSync(join(root, 'src/renderer/src/i18n/locales/en.json'), 'utf8'))
  .integrations.templates;

test('translated credential fields match the current templates', () => {
  for (const id of ['github', 'linear', 'jira', 'notion', 'stripe', 'confluence', 'sentry', 'hubspot']) {
    const template = INTEGRATION_TEMPLATES.find((entry) => entry.idSuggestion === id);
    assert.ok(template, `${id} template exists`);
    assert.equal(templates[id]?.secretHelp, template.secretHelp, `${id} secret help`);
    if (id === 'jira' || id === 'confluence') {
      assert.equal(templates[id]?.secretLabel, template.secretLabel, `${id} secret label`);
    }
  }
});

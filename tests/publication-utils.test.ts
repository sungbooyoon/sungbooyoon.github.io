import assert from 'node:assert/strict';
import test from 'node:test';

import { parsePublicationsMarkdown } from '../src/utils/publication-utils.ts';

test('classifies SSRN entries as preprints instead of journal papers', () => {
    const markdown = `## 2026

- Chaewon Yang, Sungboo Yoon, Moonseo Park, & Changbum R. Ahn (2026). Closed-Loop Perception–Action Framework for VLM-Based Relational Safety Monitoring in Construction. *SSRN preprint*.
  [DOI](https://doi.org/10.2139/ssrn.7201051)`;

    const { entries } = parsePublicationsMarkdown(markdown);

    assert.equal(entries.length, 1);
    assert.equal(entries[0].type, 'Preprint');
    assert.equal(entries[0].doi, 'https://doi.org/10.2139/ssrn.7201051');
});

test('keeps non-DOI pages separate from DOI links', () => {
    const markdown = `## 2024

- Sungboo Yoon, & Changbum R. Ahn (2024). Example Paper. In *Example Workshop 2024*.
  [Link](https://example.com/paper)`;

    const { entries } = parsePublicationsMarkdown(markdown);

    assert.equal(entries[0].link, 'https://example.com/paper');
    assert.equal(entries[0].doi, undefined);
    assert.equal(entries[0].venue, 'In Example Workshop 2024.');
});

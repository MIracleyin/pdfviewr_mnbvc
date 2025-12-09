import { describe, expect, it } from 'vitest';

import { buildDocumentUrl } from './documentUrl';

describe('buildDocumentUrl', () => {
  it('returns HTTP URLs unchanged', () => {
    expect(buildDocumentUrl('https://example.com/test.pdf')).toBe('https://example.com/test.pdf');
  });

  it('converts POSIX absolute paths to @fs URLs', () => {
    expect(buildDocumentUrl('/Users/demo/file.pdf', 'http://localhost:5173')).toBe(
      'http://localhost:5173/@fs/Users/demo/file.pdf',
    );
  });

  it('prefixes slash when path is missing leading slash', () => {
    expect(buildDocumentUrl('var/data.pdf', 'http://localhost:5173')).toBe('http://localhost:5173/@fs/var/data.pdf');
  });
});



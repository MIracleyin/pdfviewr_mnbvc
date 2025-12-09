import { describe, expect, it } from 'vitest';

import { isPosixAbsolutePath } from './path';

describe('isPosixAbsolutePath', () => {
  it('returns true for typical POSIX absolute paths', () => {
    expect(isPosixAbsolutePath('/tmp/file.pdf')).toBe(true);
    expect(isPosixAbsolutePath('/var/log/app.log')).toBe(true);
    expect(isPosixAbsolutePath('/mnt/data/folder/subdir/document.pdf')).toBe(true);
  });

  it('returns false for empty or relative values', () => {
    expect(isPosixAbsolutePath('')).toBe(false);
    expect(isPosixAbsolutePath('./relative/path')).toBe(false);
    expect(isPosixAbsolutePath('../up/one')).toBe(false);
    expect(isPosixAbsolutePath('relative')).toBe(false);
  });

  it('returns false for Windows-style or malformed inputs', () => {
    expect(isPosixAbsolutePath('C:\\Users\\file.pdf')).toBe(false);
    expect(isPosixAbsolutePath('\\\\server\\share\\file.pdf')).toBe(false);
    expect(isPosixAbsolutePath('\0/invalid')).toBe(false);
  });
});



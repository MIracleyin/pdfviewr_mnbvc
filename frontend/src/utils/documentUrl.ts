const HTTP_PATTERN = /^https?:\/\//i;

export const buildDocumentUrl = (path: string, origin?: string): string => {
  if (HTTP_PATTERN.test(path)) {
    return path;
  }

  const base = origin ?? (typeof window !== 'undefined' ? window.location.origin : '');
  if (!base) {
    return path;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  return new URL(`/@fs${normalized}`, base).toString();
};



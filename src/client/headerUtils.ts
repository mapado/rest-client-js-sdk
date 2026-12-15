export function removeAuthorization(
  headers: undefined | HeadersInit
): undefined | HeadersInit {
  if (!headers) {
    return;
  }

  if (headers instanceof Headers) {
    headers.delete('Authorization');
    return headers;
  }

  const filterAuthorization = (
    entries: Array<[string, string]>
  ): Array<[string, string]> =>
    entries.filter((header) => header[0] !== 'Authorization');

  if (Array.isArray(headers)) {
    return filterAuthorization(headers);
  }

  return Object.fromEntries(filterAuthorization(Object.entries(headers)));
}

/**
 * remove undefined key, usefull to remove Content-Type for example.
 * Does not apply on "Headers" instance as values are string in there.
 */
export function removeUndefinedHeaders(headers: HeadersInit): HeadersInit {
  if (headers instanceof Headers) {
    return headers;
  }

  const filterEntries = (
    entries: Array<[string, string]>
  ): Array<[string, string]> =>
    entries.filter((header) => header[1] !== undefined);

  if (Array.isArray(headers)) {
    return filterEntries(headers);
  }

  return Object.fromEntries(filterEntries(Object.entries(headers)));
}

export function convertToRecord(headers: HeadersInit): Record<string, string> {
  if (headers instanceof Headers) {
    return Object.fromEntries(headers.entries());
  }

  if (Array.isArray(headers)) {
    return Object.fromEntries(headers);
  }

  return headers;
}

/**
 * Value of the `error` parameter of a `WWW-Authenticate` header (RFC 6750, section 3), or null.
 * The header is parsed rather than searched: parameter names are case-insensitive (RFC 7235),
 * and a quoted value, like a `realm` or an `error_description`, may itself contain `error=`.
 */
export function getWwwAuthenticateError(header: null | string): null | string {
  if (!header) {
    return null;
  }

  const authParam = /([\w!#$%&'*+.^`|~-]+)\s*=\s*("(?:[^"\\]|\\.)*"|[^\s,]*)/g;
  for (const [, name, value] of header.matchAll(authParam)) {
    if (name.toLowerCase() === 'error') {
      return value.startsWith('"')
        ? value.slice(1, -1).replace(/\\(.)/g, '$1')
        : value;
    }
  }

  return null;
}

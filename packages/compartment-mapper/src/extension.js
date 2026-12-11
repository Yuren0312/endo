/** @module Extracts the extension from a URL pathname. */

/**
 * `parseExtension` returns the file extension for the given URL, or an empty
 * string if the path has no extension.
 * Exported for tests.
 *
 * @param {string} location
 * @returns {string}
 */
export const parseExtension = location => {
  // Ignore any query string or fragment, just as `new URL(location).pathname`
  // does. A relative specifier such as `./config.mjs?v=1.0` would otherwise
  // resolve its extension from the query (`0`) rather than the path (`mjs`).
  const queryOrFragment = location.search(/[?#]/);
  const pathname =
    queryOrFragment < 0 ? location : location.slice(0, queryOrFragment);
  const lastSlash = pathname.lastIndexOf('/');
  if (lastSlash < 0) {
    return '';
  }
  const base = pathname.slice(lastSlash + 1);
  const lastDot = base.lastIndexOf('.');
  if (lastDot < 0) {
    return '';
  }
  return base.slice(lastDot + 1);
};

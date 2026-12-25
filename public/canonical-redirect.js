(function (root) {
  'use strict';
  var CANONICAL_ORIGIN = 'https://tech-markets.pages.dev';
  var LEGACY_HOSTS = {
    'b83257227-cmyk.github.io': '/tech-market',
    'tech-market-c2f.pages.dev': ''
  };
  function resolve(hostname, pathname, search, hash) {
    var host = String(hostname || '').toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(LEGACY_HOSTS, host)) return null;
    var path = String(pathname || '/');
    if (path.charAt(0) !== '/') path = '/' + path;
    var prefix = LEGACY_HOSTS[host];
    if (prefix && (path === prefix || path.indexOf(prefix + '/') === 0)) {
      path = path.slice(prefix.length) || '/';
    }
    if (path.charAt(0) !== '/') path = '/' + path;
    var target = new URL(path, CANONICAL_ORIGIN);
    target.search = String(search || '');
    target.hash = String(hash || '');
    return target.href;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { resolveCanonicalRedirect: resolve };
  }
  if (root && root.location && typeof root.location.replace === 'function') {
    var target = resolve(root.location.hostname, root.location.pathname, root.location.search, root.location.hash);
    if (target && target !== root.location.href) root.location.replace(target);
  }
})(typeof window !== 'undefined' ? window : null);

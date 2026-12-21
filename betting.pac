// Auto-updated: 2026-12-21 00:31:06 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 221.176.85.235:1080; SOCKS5 58.48.84.30:7302; SOCKS5 221.10.151.38:1080; SOCKS5 221.176.85.228:1080; PROXY 127.0.0.1:0";
}
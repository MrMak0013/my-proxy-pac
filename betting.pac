// Auto-updated: 2026-12-21 22:56:11 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 180.125.216.109:8118; SOCKS5 58.48.84.30:7302; SOCKS5 58.19.233.15:1080; PROXY 127.0.0.1:0";
}
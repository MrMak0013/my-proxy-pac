// Auto-updated: 2026-12-26 19:26:14 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 61.142.113.42:6666; SOCKS5 58.48.84.30:7302; PROXY 139.227.221.198:8085; SOCKS5 210.77.22.243:7897; PROXY 127.0.0.1:0";
}
// Auto-updated: 2026-12-26 15:07:35 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 61.142.113.42:6666; PROXY 139.227.221.198:8085; SOCKS5 117.185.82.54:8118; PROXY 127.0.0.1:0";
}
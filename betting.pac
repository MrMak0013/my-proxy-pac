// Auto-updated: 2026-12-23 03:10:06 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 61.155.3.26:8090; SOCKS5 113.250.190.81:55846; SOCKS5 117.185.82.54:8118; PROXY 127.0.0.1:0";
}
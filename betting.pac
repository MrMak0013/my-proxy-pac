// Auto-updated: 2026-12-22 22:50:29 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 94.68.245.147:8080; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 113.250.190.81:55846; SOCKS5 58.19.233.15:1080; SOCKS 183.172.57.152:10090; SOCKS5 183.172.57.152:10090; SOCKS5 117.185.82.54:8118; PROXY 127.0.0.1:0";
}
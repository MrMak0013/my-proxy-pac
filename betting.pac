// Auto-updated: 2026-12-17 16:49:55 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 203.19.38.114:1080; PROXY 139.227.221.198:8085; SOCKS5 121.227.109.62:7890; PROXY 127.0.0.1:0";
}
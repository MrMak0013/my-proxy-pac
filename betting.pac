// Auto-updated: 2026-12-16 16:06:53 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 153.0.171.163:8085; PROXY 203.19.38.114:1080; SOCKS5 121.227.109.62:7890; PROXY 127.0.0.1:0";
}
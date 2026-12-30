// Auto-updated: 2026-12-30 03:18:10 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 61.142.113.42:6666; SOCKS5 221.176.85.228:1080; PROXY 139.227.221.198:8085; PROXY 127.0.0.1:0";
}
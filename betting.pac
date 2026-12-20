// Auto-updated: 2026-12-20 17:54:19 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS 183.45.77.79:1080; SOCKS5 210.77.22.138:7890; SOCKS5 124.221.234.100:1080; PROXY 139.227.221.198:8085; PROXY 47.92.152.43:6379; PROXY 127.0.0.1:0";
}
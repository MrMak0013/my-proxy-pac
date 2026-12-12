// Auto-updated: 2026-12-12 20:11:04 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 183.60.148.6:20000; SOCKS5 113.249.111.67:1080; SOCKS5 221.176.85.231:1080; PROXY 113.204.79.230:9091; PROXY 153.0.171.163:8085; SOCKS5 221.176.85.232:1080; PROXY 127.0.0.1:0";
}
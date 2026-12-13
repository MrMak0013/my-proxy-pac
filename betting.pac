// Auto-updated: 2026-12-13 08:37:23 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 175.155.178.210:1080; SOCKS5 183.60.148.6:20000; PROXY 113.204.79.230:9091; SOCKS5 113.249.111.67:1080; PROXY 127.0.0.1:0";
}
// Auto-updated: 2026-12-11 11:43:17 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 221.176.85.236:1080; SOCKS5 113.249.111.67:1080; PROXY 203.19.38.114:1080; PROXY 113.204.79.230:9091; PROXY 42.236.82.248:10808; PROXY 127.0.0.1:0";
}
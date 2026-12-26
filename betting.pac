// Auto-updated: 2026-12-26 08:20:01 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 223.72.47.245:6080; SOCKS5 183.173.161.157:15732; SOCKS5 58.48.84.30:7302; PROXY 203.19.38.114:1080; PROXY 139.227.221.198:8085; SOCKS5 117.185.82.54:8118; PROXY 127.0.0.1:0";
}
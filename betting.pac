// Auto-updated: 2026-12-19 05:58:36 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 221.176.85.225:1080; SOCKS5 58.19.233.15:1080; SOCKS5 223.254.131.51:10802; PROXY 103.85.173.82:8088; PROXY 139.227.221.198:8085; PROXY 153.0.171.163:8085; SOCKS5 221.176.85.231:1080; PROXY 127.0.0.1:0";
}
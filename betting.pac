// Auto-updated: 2026-12-25 21:39:10 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 58.19.233.15:1080; SOCKS5 58.48.84.30:7302; SOCKS5 61.142.113.42:6666; SOCKS5 221.176.85.229:1080; SOCKS5 117.134.203.58:10800; PROXY 139.227.221.198:8085; PROXY 123.112.214.167:9000; PROXY 127.0.0.1:0";
}
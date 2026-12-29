// Auto-updated: 2026-12-29 17:34:42 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS 116.172.234.154:1181; SOCKS5 221.176.85.231:1080; PROXY 139.227.221.198:8085; PROXY 119.51.65.228:8085; PROXY 127.0.0.1:0";
}
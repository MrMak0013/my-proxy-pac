// Auto-updated: 2026-12-25 02:14:49 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 116.171.20.136:3128; SOCKS5 101.42.108.34:1080; SOCKS5 58.48.84.30:7302; PROXY 139.227.221.198:8085; SOCKS5 117.185.82.54:8118; SOCKS5 117.134.203.58:10800; PROXY 127.0.0.1:0";
}
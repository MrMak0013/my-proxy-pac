// Auto-updated: 2026-12-24 21:52:29 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 116.171.20.136:3128; SOCKS5 221.176.85.238:1080; SOCKS5 221.176.85.232:1080; SOCKS5 221.176.85.231:1080; SOCKS5 117.185.82.54:8118; PROXY 127.0.0.1:0";
}
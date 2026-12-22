// Auto-updated: 2026-12-22 17:53:13 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 94.68.245.147:8080; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 101.42.108.34:1080; SOCKS5 221.176.85.235:1080; SOCKS5 60.16.160.232:1080; PROXY 59.66.29.237:7899; SOCKS5 117.185.82.54:8118; PROXY 127.0.0.1:0";
}
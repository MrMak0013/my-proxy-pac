// Auto-updated: 2026-12-23 22:04:33 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 101.42.108.34:1080; SOCKS5 58.48.84.30:7302; PROXY 103.139.212.87:7890; SOCKS5 117.185.82.54:8118; SOCKS5 221.176.85.236:1080; PROXY 127.0.0.1:0";
}
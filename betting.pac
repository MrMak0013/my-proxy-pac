// Auto-updated: 2026-12-20 01:45:37 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 188.164.201.197:666; PROXY 150.140.148.235:80; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 180.125.216.109:8118; SOCKS5 121.227.109.62:7890; SOCKS5 58.48.84.30:7302; PROXY 127.0.0.1:0";
}
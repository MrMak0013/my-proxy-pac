// Auto-updated: 2026-12-23 10:04:58 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 94.68.245.147:8080; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 103.139.212.87:7890; SOCKS5 58.48.84.30:7302; PROXY 59.66.29.237:7899; SOCKS5 117.185.82.54:8118; PROXY 116.172.234.154:1181; PROXY 127.0.0.1:0";
}
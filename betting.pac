// Auto-updated: 2026-12-18 00:24:35 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 188.164.201.197:666; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 103.139.212.87:7890; PROXY 203.19.38.114:1080; PROXY 153.0.171.163:8085; SOCKS5 121.227.109.62:7890; SOCKS5 61.190.77.79:1080; PROXY 39.104.23.154:8888; PROXY 127.0.0.1:0";
}
// Auto-updated: 2026-12-14 00:10:44 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 183.60.148.6:20000; SOCKS5 111.193.226.105:7890; PROXY 180.104.39.169:8081; SOCKS5 113.249.111.67:1080; SOCKS 111.193.226.105:7890; PROXY 127.0.0.1:0";
}
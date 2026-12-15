// Auto-updated: 2026-12-15 11:30:52 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 36.140.164.152:10808; SOCKS5 113.249.111.67:1080; SOCKS5 121.227.109.62:7890; PROXY 127.0.0.1:0";
}
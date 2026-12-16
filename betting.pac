// Auto-updated: 2026-12-16 05:15:25 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 223.254.131.51:10802; SOCKS5 218.77.50.79:6666; SOCKS5 121.227.109.62:7890; PROXY 127.0.0.1:0";
}
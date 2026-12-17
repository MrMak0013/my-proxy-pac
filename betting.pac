// Auto-updated: 2026-12-17 03:16:50 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 221.176.85.235:1080; SOCKS5 61.190.77.79:1080; SOCKS5 121.227.109.62:7890; SOCKS 210.76.195.233:7895; PROXY 127.0.0.1:0";
}
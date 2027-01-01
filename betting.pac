// Auto-updated: 2027-01-01 22:54:44 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 113.219.237.113:25565; SOCKS5 175.27.252.26:1080; SOCKS5 36.103.198.235:7890; PROXY 127.0.0.1:0";
}
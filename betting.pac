// Auto-updated: 2027-01-02 03:11:38 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 94.68.245.147:8080; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 113.219.237.113:21483; SOCKS5 113.219.237.113:25565; SOCKS5 113.219.237.113:23538; PROXY 140.246.125.194:9099; PROXY 139.227.221.198:8085; SOCKS5 36.103.198.235:7890; PROXY 127.0.0.1:0";
}
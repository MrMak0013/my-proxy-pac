// Auto-updated: 2027-01-02 10:28:17 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 188.4.151.116:8080; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 119.167.30.61:1081; PROXY 27.17.151.10:5003; PROXY 139.227.221.198:8085; SOCKS5 36.103.198.235:7890; PROXY 127.0.0.1:0";
}
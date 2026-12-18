// Auto-updated: 2026-12-18 05:47:16 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 150.140.148.235:80; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 223.254.131.51:10802; PROXY 58.254.153.146:17981; SOCKS5 58.48.84.30:7302; SOCKS5 121.227.109.62:7890; PROXY 127.0.0.1:0";
}
// Auto-updated: 2026-12-16 23:04:57 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 188.164.201.197:666; PROXY 150.140.148.235:80; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 223.254.131.51:10802; SOCKS5 221.176.85.226:1080; SOCKS5 121.227.109.62:7890; PROXY 127.0.0.1:0";
}
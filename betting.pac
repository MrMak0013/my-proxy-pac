// Auto-updated: 2026-12-19 16:41:49 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 223.254.131.51:10802; SOCKS5 221.176.85.230:1080; PROXY 139.227.221.198:8085; SOCKS5 121.227.109.62:7890; SOCKS5 221.176.85.235:1080; SOCKS5 221.176.85.238:1080; PROXY 127.0.0.1:0";
}
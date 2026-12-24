// Auto-updated: 2026-12-24 09:27:04 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 94.68.245.147:8080; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "SOCKS5 58.48.84.30:7302; PROXY 139.227.221.198:8085; PROXY 59.66.29.237:7899; SOCKS5 60.190.195.222:50002; SOCKS5 101.42.108.34:1080; SOCKS5 60.190.195.222:50001; PROXY 127.0.0.1:0";
}
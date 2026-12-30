// Auto-updated: 2026-12-30 23:57:03 UTC
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || shExpMatch(host, "*githubusercontent.com*")) {
    return "DIRECT";
  }

  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "PROXY 94.70.148.177:8080; PROXY 127.0.0.1:0";
  }

  // 2. Raybet и все его скрытые API-домены -> Китай (CN)
  return "PROXY 103.139.212.87:7890; SOCKS5 116.172.234.154:1181; SOCKS5 166.111.79.220:10090; PROXY 27.152.167.89:1080; PROXY 139.227.221.198:8085; PROXY 127.0.0.1:0";
}
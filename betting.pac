// Auto-updated: 2026-12-10 15:08:52 UTC
function FindProxyForURL(url, host) {
  // 1. Stoiximan -> Греция (GR)
  if (shExpMatch(host, "*stoiximan.*")) {
    return "SOCKS5 62.217.77.159:1080; PROXY 127.0.0.1:0";
  }

  // 2. Raybet -> Китай (CN)
  if (shExpMatch(host, "*raybet.*")) {
    return "SOCKS5 221.176.85.225:1080; SOCKS5 221.176.85.229:1080; SOCKS5 113.249.111.67:1080; PROXY 153.0.171.163:8085; PROXY 113.204.79.230:9091; PROXY 127.0.0.1:0";
  }

  // Все остальные сайты не затрагиваются
  return "DIRECT";
}
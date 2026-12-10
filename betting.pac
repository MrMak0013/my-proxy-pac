function FindProxyForURL(url, host) {
  // 1. Греция — Stoiximan
  if (shExpMatch(host, "*stoiximan.gr*")) {
    return "SOCKS5 62.217.77.159:1080; SOCKS5 84.205.229.213:8080; SOCKS5 149.210.44.175:1080; SOCKS5 46.183.21.158:4444; PROXY 150.140.148.235:80; PROXY 127.0.0.1:0";
  }

  // 2. Колумбия — Betano
  if (shExpMatch(host, "*betano.co*") || shExpMatch(host, "*betano.com*")) {
    return "SOCKS5 177.253.196.99:1080; SOCKS5 177.253.115.250:1080; SOCKS5 177.253.103.74:1080; SOCKS5 177.253.83.186:1080; SOCKS 170.238.239.71:60606; SOCKS 181.48.243.194:4153; SOCKS 181.57.178.146:1080; SOCKS 181.205.207.66:1080; PROXY 127.0.0.1:0";
  }

  // 3. Китай — Raybet
  if (shExpMatch(host, "*raybet.lol*") || shExpMatch(host, "*raybet.*")) {
    return "SOCKS5 183.60.148.6:20000; SOCKS 39.175.80.225:1080; SOCKS 125.122.85.62:50000; PROXY 103.213.97.78:80; PROXY 221.231.13.198:1080; PROXY 58.216.109.14:800; PROXY 115.231.181.40:8128; SOCKS5 59.46.216.131:30001; PROXY 127.0.0.1:0";
  }

  // 4. Австрия, Чехия, Италия — Pinnacle
  if (shExpMatch(host, "*pinnacle.com*") || shExpMatch(host, "*pinnacle888*") || shExpMatch(host, "*pinnacle.*")) {
    return "PROXY 62.99.138.162:80; PROXY 213.33.126.130:80; PROXY 213.143.113.82:80; SOCKS5 83.215.25.66:9050; SOCKS5 176.62.229.96:1080; SOCKS5 103.181.4.104:1080; SOCKS5 176.62.233.206:1080; SOCKS5 176.74.140.141:1080; SOCKS5 5.133.99.199:1080; SOCKS 5.95.121.180:4153; SOCKS 84.247.236.86:48293; SOCKS 46.21.186.252:1080; PROXY 127.0.0.1:0";
  }

  // 5. Marathonbet (пул Австрия / Чехия)
  if (shExpMatch(host, "*marathonbet.com*") || shExpMatch(host, "*marathonbet.*")) {
    return "PROXY 62.99.138.162:80; PROXY 213.33.126.130:80; PROXY 213.143.113.82:80; SOCKS5 83.215.25.66:9050; SOCKS5 194.182.187.78:1080; SOCKS5 176.62.229.96:1080; SOCKS5 103.181.4.104:1080; SOCKS5 176.62.233.206:1080; SOCKS5 176.74.140.141:1080; SOCKS 90.182.147.170:4145; PROXY 127.0.0.1:0";
  }

  // 6. США — FanDuel
  if (shExpMatch(host, "*fanduel.com*")) {
    return "SOCKS5 208.102.51.6:58208; SOCKS5 69.61.200.104:36181; SOCKS5 66.42.224.229:41679; SOCKS5 72.195.114.184:4145; SOCKS5 174.77.111.196:4145; SOCKS5 174.77.111.197:4145; SOCKS5 98.170.57.231:4145; SOCKS5 98.175.31.195:4145; PROXY 127.0.0.1:0";
  }

  // 7. Остальные БК и сканеры (основной прокси или пул AT/CZ/IT)
  if (shExpMatch(host, "*bet365.*") || shExpMatch(host, "*unibet.*") ||
      shExpMatch(host, "*18bet.*") || shExpMatch(host, "*gg.bet*") ||
      shExpMatch(host, "*ggbet.*") || shExpMatch(host, "*oddshub.io*") ||
      shExpMatch(host, "*bmbets.*") || shExpMatch(host, "*betmonitor.*") ||
      shExpMatch(host, "*oddsportal.*") || shExpMatch(host, "*sofascore.*")) {
    return "PROXY 62.99.138.162:80; PROXY 213.33.126.130:80; PROXY 213.143.113.82:80; SOCKS5 83.215.25.66:9050; SOCKS5 176.62.229.96:1080; SOCKS5 103.181.4.104:1080; SOCKS5 176.62.233.206:1080; SOCKS5 176.74.140.141:1080; SOCKS5 5.133.99.199:1080; SOCKS 5.95.121.180:4153; SOCKS 84.247.236.86:48293; SOCKS 46.21.186.252:1080; PROXY 127.0.0.1:0";
  }

  return "DIRECT";
}
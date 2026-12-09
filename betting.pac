function FindProxyForURL(url, host) {
  // 1. Греция — Stoiximan
  if (shExpMatch(host, "*stoiximan.gr*")) {
    return "PROXY 150.140.148.235:80; SOCKS5 62.217.77.159:1080; SOCKS5 84.205.229.213:8080; SOCKS5 149.210.44.175:1080; SOCKS5 46.183.21.158:4444; PROXY 127.0.0.1:0";
  }

  // 2. Колумбия — Betano
  if (shExpMatch(host, "*betano.co*") || shExpMatch(host, "*betano.com*")) {
    return "SOCKS5 177.253.220.187:1080; SOCKS 181.48.243.194:4153; SOCKS 201.184.179.198:1080; SOCKS 177.253.226.210:1080; PROXY 186.31.197.3:8080; SOCKS5 177.253.231.138:1080; SOCKS 181.204.39.202:53740; PROXY 181.79.57.57:8080; PROXY 127.0.0.1:0";
  }

  // 3. Китай — Raybet
  if (shExpMatch(host, "*raybet.lol*") || shExpMatch(host, "*raybet.*")) {
    return "PROXY 103.213.97.78:80; PROXY 221.231.13.198:1080; PROXY 58.216.109.14:800; PROXY 115.231.181.40:8128; SOCKS5 59.46.216.131:30001; SOCKS5 203.25.208.163:1100; PROXY 120.92.211.211:7890; PROXY 112.93.118.61:3128; PROXY 127.0.0.1:0";
  }

  // 4. Австрия, Чехия, Италия — Pinnacle
  if (shExpMatch(host, "*pinnacle.com*") || shExpMatch(host, "*pinnacle888*") || shExpMatch(host, "*pinnacle.*")) {
    return "SOCKS 185.196.178.238:60606; PROXY 62.99.138.162:80; PROXY 213.33.126.130:80; PROXY 213.143.113.82:80; SOCKS 90.178.216.215:4153; PROXY 147.231.163.133:80; SOCKS5 103.181.4.104:1080; PROXY 77.240.102.149:800; SOCKS 91.192.25.158:4145; PROXY 77.242.177.57:3128; SOCKS5 77.81.230.90:9050; SOCKS5 5.133.99.199:1080; PROXY 127.0.0.1:0";
  }

  // 5. Marathonbet (пул Австрия / Чехия)
  if (shExpMatch(host, "*marathonbet.com*") || shExpMatch(host, "*marathonbet.*")) {
    return "SOCKS 185.196.178.238:60606; PROXY 62.99.138.162:80; PROXY 213.33.126.130:80; PROXY 213.143.113.82:80; SOCKS5 83.215.25.66:9050; SOCKS 90.178.216.215:4153; PROXY 147.231.163.133:80; SOCKS5 103.181.4.104:1080; PROXY 77.240.102.149:800; PROXY 95.129.101.73:80; PROXY 127.0.0.1:0";
  }

  // 6. США — FanDuel
  if (shExpMatch(host, "*fanduel.com*")) {
    return "SOCKS5 208.102.51.6:58208; SOCKS5 69.61.200.104:36181; SOCKS5 66.42.224.229:41679; SOCKS5 72.195.114.184:4145; SOCKS5 174.77.111.196:4145; SOCKS5 174.77.111.197:4145; SOCKS5 98.170.57.231:4145; SOCKS5 72.195.114.169:4145; PROXY 127.0.0.1:0";
  }

  // 7. Остальные БК и сканеры (основной прокси или пул AT/CZ/IT)
  if (shExpMatch(host, "*bet365.*") || shExpMatch(host, "*unibet.*") ||
      shExpMatch(host, "*18bet.*") || shExpMatch(host, "*gg.bet*") ||
      shExpMatch(host, "*ggbet.*") || shExpMatch(host, "*oddshub.io*") ||
      shExpMatch(host, "*bmbets.*") || shExpMatch(host, "*betmonitor.*") ||
      shExpMatch(host, "*oddsportal.*") || shExpMatch(host, "*sofascore.*")) {
    return "SOCKS 185.196.178.238:60606; PROXY 62.99.138.162:80; PROXY 213.33.126.130:80; PROXY 213.143.113.82:80; SOCKS 90.178.216.215:4153; PROXY 147.231.163.133:80; SOCKS5 103.181.4.104:1080; PROXY 77.240.102.149:800; SOCKS 91.192.25.158:4145; PROXY 77.242.177.57:3128; SOCKS5 77.81.230.90:9050; SOCKS5 5.133.99.199:1080; PROXY 127.0.0.1:0";
  }

  return "DIRECT";
}
function FindProxyForURL(url, host) {
  if (shExpMatch(host, "*stoiximan.gr*")) {
    return "PROXY 150.140.148.235:80; SOCKS5 62.217.77.159:1080; SOCKS5 84.205.229.213:8080; SOCKS5 149.210.44.175:1080; SOCKS5 46.183.21.158:4444; PROXY 127.0.0.1:0";
  }
  if (shExpMatch(host, "*betano.co*") || shExpMatch(host, "*betano.com*")) {
    return "SOCKS5 177.253.220.187:1080; SOCKS 181.48.243.194:4153; SOCKS 201.184.179.198:1080; SOCKS 177.253.226.210:1080; PROXY 186.31.197.3:8080; SOCKS5 177.253.231.138:1080; SOCKS 181.204.39.202:53740; PROXY 181.79.57.57:8080; PROXY 127.0.0.1:0";
  }
  if (shExpMatch(host, "*fanduel.com*")) {
    return "SOCKS5 208.102.51.6:58208; SOCKS5 69.61.200.104:36181; SOCKS5 66.42.224.229:41679; SOCKS5 72.195.114.184:4145; SOCKS5 174.77.111.196:4145; SOCKS5 174.77.111.197:4145; SOCKS5 98.170.57.231:4145; SOCKS5 72.195.114.169:4145; PROXY 127.0.0.1:0";
  }
  if (shExpMatch(host, "*bet365.*") || shExpMatch(host, "*pinnacle*") ||
      shExpMatch(host, "*unibet.*") || shExpMatch(host, "*18bet.*") ||
      shExpMatch(host, "*gg.bet*") || shExpMatch(host, "*ggbet.*") ||
      shExpMatch(host, "*raybet*") || shExpMatch(host, "*oddshub.io*") ||
      shExpMatch(host, "*bmbets.*") || shExpMatch(host, "*betmonitor.*") ||
      shExpMatch(host, "*oddsportal.*") || shExpMatch(host, "*sofascore.*")) {
    return "SOCKS5 5.255.117.127:1080; SOCKS5 5.255.99.75:1080; SOCKS5 5.255.103.55:1080; SOCKS5 5.255.123.162:1080; SOCKS5 5.255.113.177:1080; PROXY 45.131.6.46:80; PROXY 45.131.7.234:80; PROXY 45.131.4.75:80; PROXY 127.0.0.1:0";
  }
  return "DIRECT";
}
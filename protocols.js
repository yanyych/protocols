const protocols = [
  {
    "id": "http",
    "name": "HTTP",
    "category": "web",
    "purpose": "Обмен веб-ресурсами между клиентом и сервером.",
    "exchange": "Клиент отправляет запрос с методом и адресом ресурса. Сервер возвращает код состояния, заголовки и при необходимости тело ответа.",
    "related": [
      "https",
      "tcp",
      "quic",
      "websocket",
      "proxy"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc9110.html"
  },
  {
    "id": "https",
    "name": "HTTPS",
    "category": "web",
    "purpose": "Защищенный обмен HTTP-сообщениями.",
    "exchange": "В типичном случае HTTP поверх TCP клиент устанавливает TCP-соединение, затем TLS-сессию и передает HTTP-сообщения по защищенному каналу.",
    "related": [
      "http",
      "tls",
      "tcp",
      "quic",
      "doh"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc8446.html"
  },
  {
    "id": "websocket",
    "name": "WebSocket",
    "category": "web",
    "purpose": "Двусторонний обмен сообщениями в реальном времени.",
    "exchange": "В классическом варианте клиент запрашивает переключение протокола HTTP/1.1. После согласования стороны могут независимо отправлять кадры.",
    "related": [
      "http",
      "https",
      "tcp"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc6455.html"
  },
  {
    "id": "webrtc",
    "name": "WebRTC",
    "category": "web",
    "purpose": "Передача аудио, видео и данных между приложениями в реальном времени.",
    "exchange": "Стороны согласуют параметры сеанса и находят сетевой путь; затем передают защищенные медиаданные или сообщения.",
    "related": [
      "udp",
      "tls",
      "ip",
      "sip"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc8825.html"
  },
  {
    "id": "quic",
    "name": "QUIC",
    "category": "transport",
    "purpose": "Защищенная передача нескольких независимых потоков поверх UDP.",
    "exchange": "При установлении соединения согласуются транспортные и криптографические параметры; данные передаются в потоках с подтверждением доставки.",
    "related": [
      "udp",
      "tls",
      "https"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc9000.html"
  },
  {
    "id": "tcp",
    "name": "TCP",
    "category": "transport",
    "purpose": "Надежный упорядоченный поток байтов между приложениями.",
    "exchange": "Клиент посылает SYN, сервер отвечает SYN-ACK, клиент подтверждает ACK. Далее используются номера последовательности, подтверждения и повторная передача.",
    "related": [
      "ip",
      "udp",
      "http",
      "tls",
      "sip",
      "rtsp",
      "rtmp"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc9293.html"
  },
  {
    "id": "udp",
    "name": "UDP",
    "category": "transport",
    "purpose": "Передача отдельных датаграмм без встроенной гарантии доставки и порядка.",
    "exchange": "Отправитель формирует датаграмму с портами, получатель принимает ее без обязательного установления соединения.",
    "related": [
      "ip",
      "tcp",
      "dns",
      "quic"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc768.html"
  },
  {
    "id": "ip",
    "name": "IP (IPv4)",
    "category": "network",
    "purpose": "Адресация и доставка пакетов между сетями.",
    "exchange": "Пакет содержит адреса отправителя и получателя. Маршрутизаторы выбирают следующий узел по таблицам маршрутизации.",
    "related": [
      "ipv6",
      "bgp",
      "icmp",
      "tcp",
      "udp",
      "ethernet",
      "igmp",
      "pppoe"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc791.html"
  },
  {
    "id": "bgp",
    "name": "BGP",
    "category": "network",
    "purpose": "Обмен маршрутами между автономными системами.",
    "exchange": "Соседи устанавливают сеанс TCP и обмениваются сведениями о доступных сетях и атрибутах маршрутов.",
    "related": [
      "ip",
      "ipv6",
      "tcp"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc4271.html"
  },
  {
    "id": "ipv6",
    "name": "IPv6",
    "category": "network",
    "purpose": "Сетевая адресация с 128-битными адресами.",
    "exchange": "Узлы формируют IPv6-пакеты и взаимодействуют с маршрутизаторами; обнаружение соседей использует ICMPv6.",
    "related": [
      "ip",
      "icmp",
      "dns"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc8200.html"
  },
  {
    "id": "dns",
    "name": "DNS",
    "category": "services",
    "purpose": "Получение записей, связанных с доменными именами.",
    "exchange": "Клиент обращается к резолверу. При отсутствии ответа в кеше резолвер может обратиться к корневому, доменному и авторитетному серверам.",
    "related": [
      "udp",
      "tcp",
      "doh",
      "dnssec",
      "http",
      "https"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc1035.html"
  },
  {
    "id": "doh",
    "name": "DNS over HTTPS",
    "category": "services",
    "purpose": "Передача DNS-запросов внутри HTTPS.",
    "exchange": "Клиент отправляет DNS-запрос HTTPS-резолверу через защищенное соединение, затем получает DNS-ответ.",
    "related": [
      "dns",
      "https",
      "tls",
      "dnssec"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc8484.html"
  },
  {
    "id": "dnssec",
    "name": "DNSSEC",
    "category": "services",
    "purpose": "Проверка подлинности и целостности подписанных DNS-данных.",
    "exchange": "Резолвер проверяет подписи и цепочку доверия для подписанных записей. Сам DNSSEC не шифрует запросы.",
    "related": [
      "dns",
      "doh"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc4033.html"
  },
  {
    "id": "dhcp",
    "name": "DHCP",
    "category": "services",
    "purpose": "Автоматическая выдача сетевых параметров клиенту.",
    "exchange": "При первичном получении IPv4-адреса часто используется цикл Discover, Offer, Request, ACK.",
    "related": [
      "ip",
      "udp",
      "dns"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc2131.html"
  },
  {
    "id": "icmp",
    "name": "ICMP",
    "category": "network",
    "purpose": "Служебные сообщения об ошибках и диагностике IP.",
    "exchange": "Например, Echo Request и Echo Reply позволяют проверить, отвечает ли узел на диагностический запрос.",
    "related": [
      "ip",
      "ipv6"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc792.html"
  },
  {
    "id": "ntp",
    "name": "NTP",
    "category": "services",
    "purpose": "Синхронизация времени устройств.",
    "exchange": "Клиент обменивается временными метками с сервером и оценивает задержку и смещение часов.",
    "related": [
      "udp",
      "ip"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc5905.html"
  },
  {
    "id": "wifi",
    "name": "Wi-Fi",
    "category": "access",
    "purpose": "Беспроводное подключение к локальной сети.",
    "exchange": "Устройство обнаруживает точку доступа, выполняет необходимые процедуры аутентификации и ассоциации, затем получает доступ к сети.",
    "related": [
      "wpa3",
      "radius",
      "dhcp",
      "captive"
    ],
    "spec": "https://standards.ieee.org/"
  },
  {
    "id": "wpa3",
    "name": "WPA3",
    "category": "access",
    "purpose": "Защита беспроводного доступа.",
    "exchange": "В персональном режиме SAE используется для согласования секрета, после чего устанавливаются ключи защиты канала.",
    "related": [
      "wifi",
      "radius"
    ],
    "spec": "https://www.wi-fi.org/"
  },
  {
    "id": "radius",
    "name": "RADIUS / 802.1X",
    "category": "access",
    "purpose": "Управление сетевым доступом с централизованной аутентификацией.",
    "exchange": "При типичном корпоративном подключении устройство взаимодействует с аутентификатором, который передает данные аутентификации RADIUS-серверу.",
    "related": [
      "wifi",
      "wpa3"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc2865.html"
  },
  {
    "id": "captive",
    "name": "Captive Portal",
    "category": "access",
    "purpose": "Ограничение сетевого доступа до выполнения условий входа.",
    "exchange": "После подключения к сети клиент обнаруживает ограничение и открывает страницу портала; доступ предоставляется после выполнения требований.",
    "related": [
      "wifi",
      "dhcp",
      "http",
      "https"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc8908.html"
  },
  {
    "id": "smtp",
    "name": "SMTP",
    "category": "application",
    "purpose": "Отправка и пересылка электронной почты.",
    "exchange": "Почтовый клиент или сервер устанавливает соединение, согласует отправителя и получателей, передает сообщение.",
    "related": [
      "tcp",
      "tls",
      "pop3",
      "imap",
      "dns"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc5321.html"
  },
  {
    "id": "pop3",
    "name": "POP3",
    "category": "application",
    "purpose": "Получение писем с почтового сервера.",
    "exchange": "После аутентификации клиент запрашивает список сообщений и получает выбранные письма.",
    "related": [
      "smtp",
      "imap",
      "tcp",
      "tls"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc1939.html"
  },
  {
    "id": "imap",
    "name": "IMAP",
    "category": "application",
    "purpose": "Работа с письмами и папками на сервере.",
    "exchange": "Клиент выбирает почтовый ящик, запрашивает сообщения и синхронизирует изменения их состояния.",
    "related": [
      "smtp",
      "pop3",
      "tcp",
      "tls"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc9051.html"
  },
  {
    "id": "ftp",
    "name": "FTP",
    "category": "application",
    "purpose": "Передача файлов между клиентом и сервером.",
    "exchange": "Команды передаются по управляющему соединению; для передачи файлов открывается отдельное соединение данных.",
    "related": [
      "tcp",
      "ssh",
      "smb"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc959.html"
  },
  {
    "id": "smb",
    "name": "SMB",
    "category": "application",
    "purpose": "Совместный доступ к файлам и другим ресурсам в сети.",
    "exchange": "Клиент согласует версию протокола, проходит аутентификацию и обращается к общему ресурсу.",
    "related": [
      "tcp",
      "ftp"
    ],
    "spec": "https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-smb2/"
  },
  {
    "id": "ssh",
    "name": "SSH",
    "category": "security",
    "purpose": "Защищенное удаленное управление и передача данных.",
    "exchange": "Клиент и сервер согласуют алгоритмы и ключи, проверяется подлинность сервера и выполняется аутентификация пользователя.",
    "related": [
      "tcp",
      "tls",
      "ftp"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc4251.html"
  },
  {
    "id": "tls",
    "name": "TLS / SSL",
    "category": "security",
    "purpose": "Защита данных при передаче и аутентификация сторон.",
    "exchange": "Стороны согласуют параметры, устанавливают ключи и проверяют подлинность в соответствии с выбранным режимом; затем защищают прикладные данные. SSL — устаревший предшественник TLS.",
    "related": [
      "https",
      "tcp",
      "quic",
      "ssh"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc8446.html"
  },
  {
    "id": "proxy",
    "name": "HTTP Proxy",
    "category": "security",
    "purpose": "Посредничество при отправке HTTP-запросов.",
    "exchange": "Клиент направляет запрос прокси, а тот обращается к целевому ресурсу; CONNECT может создать туннель.",
    "related": [
      "http",
      "https",
      "socks5"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc9110.html"
  },
  {
    "id": "socks5",
    "name": "SOCKS5",
    "category": "security",
    "purpose": "Передача сетевого трафика через посредника.",
    "exchange": "Клиент согласует способ аутентификации и передает прокси адрес назначения; после успеха прокси ретранслирует трафик.",
    "related": [
      "proxy",
      "tcp",
      "udp"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc1928.html"
  },
  {
    "id": "wireguard",
    "name": "WireGuard",
    "category": "security",
    "purpose": "Защищенный VPN-туннель для IP-трафика.",
    "exchange": "Участники согласуют сеансовые ключи и отправляют зашифрованные IP-пакеты поверх UDP.",
    "related": [
      "ip",
      "udp",
      "ipsec"
    ],
    "spec": "https://www.wireguard.com/protocol/"
  },
  {
    "id": "ipsec",
    "name": "IPsec",
    "category": "security",
    "purpose": "Защита IP-пакетов на сетевом уровне.",
    "exchange": "Стороны устанавливают параметры безопасности; в зависимости от конфигурации пакеты аутентифицируются и/или шифруются.",
    "related": [
      "ip",
      "ipv6",
      "wireguard"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc4301.html"
  },
  {
    "id": "modbus",
    "name": "Modbus",
    "category": "application",
    "purpose": "Обмен данными с промышленными устройствами.",
    "exchange": "Клиент отправляет запрос с кодом функции, например на чтение регистров, а сервер возвращает данные или сообщение об ошибке.",
    "related": [
      "tcp",
      "ip"
    ],
    "spec": "https://www.modbus.org/"
  },
  {
    "id": "sip",
    "name": "SIP",
    "category": "web",
    "purpose": "Установление, изменение и завершение сеансов связи.",
    "exchange": "Инициатор посылает INVITE, получатель отвечает кодом состояния, ACK подтверждает успешное установление. BYE завершает сеанс. Медиа передается отдельно.",
    "related": [
      "webrtc",
      "udp",
      "tcp"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc3261.html"
  },
  {
    "id": "rtsp",
    "name": "RTSP",
    "category": "web",
    "purpose": "Управление потоковым воспроизведением медиа.",
    "exchange": "Клиент запрашивает описание потока, настраивает транспорт и отправляет команды PLAY или PAUSE. Сами медиаданные могут передаваться отдельно по RTP.",
    "related": [
      "tcp",
      "udp",
      "rtmp"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc7826.html"
  },
  {
    "id": "rtmp",
    "name": "RTMP",
    "category": "web",
    "purpose": "Передача аудио и видео в реальном времени, например от кодировщика к серверу.",
    "exchange": "После рукопожатия по TCP устанавливается логическое соединение, создается поток и передаются сообщения с медиаданными.",
    "related": [
      "tcp",
      "rtsp"
    ],
    "spec": "https://rtmp.veriskope.com/docs/spec/"
  },
  {
    "id": "igmp",
    "name": "IGMP и multicast",
    "category": "network",
    "purpose": "Управление участием IPv4-узлов в multicast-группах.",
    "exchange": "Маршрутизатор отправляет запросы о членстве, а узлы сообщают, какие группы хотят получать. Это позволяет не рассылать поток всем узлам сети.",
    "related": [
      "ip",
      "udp",
      "ethernet"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc3376.html"
  },
  {
    "id": "ethernet",
    "name": "Ethernet и коммутаторы",
    "category": "access",
    "purpose": "Передача кадров внутри локальной сети.",
    "exchange": "Коммутатор изучает MAC-адрес источника входящих кадров, записывает соответствие порту и пересылает известный unicast на нужный порт.",
    "related": [
      "ip",
      "wifi",
      "pppoe"
    ],
    "spec": "https://standards.ieee.org/standard/802_3-2022.html"
  },
  {
    "id": "pppoe",
    "name": "PPPoE",
    "category": "access",
    "purpose": "Организация PPP-сессии поверх Ethernet.",
    "exchange": "Клиент обнаруживает концентратор доступа посредством PADI/PADO/PADR/PADS, затем выполняет согласование PPP и передает сетевые пакеты в сессии.",
    "related": [
      "ethernet",
      "ip"
    ],
    "spec": "https://www.rfc-editor.org/rfc/rfc2516.html"
  }
];

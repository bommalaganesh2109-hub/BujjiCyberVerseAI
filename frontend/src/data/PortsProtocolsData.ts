export const portsProtocolsData = [
  {
    title: "HTTP",
    description:
      "HTTP is used to transfer web pages between browsers and web servers.",
    protocols: ["HTTP", "TCP", "Port 80"],
    example:
      "When you visit a website without HTTPS, your browser communicates using HTTP."
  },

  {
    title: "HTTPS",
    description:
      "HTTPS encrypts communication using SSL/TLS.",
    protocols: ["HTTPS", "TCP", "Port 443", "TLS/SSL"],
    example:
      "Online banking and Gmail use HTTPS."
  },

  {
    title: "FTP",
    description:
      "Transfers files between computers.",
    protocols: ["FTP", "TCP", "Port 21"],
    example:
      "Uploading website files."
  },

  {
    title: "SSH",
    description:
      "Secure remote login.",
    protocols: ["SSH", "TCP", "Port 22"],
    example:
      "Linux Server Administration."
  },

  {
    title: "Telnet",
    description:
      "Remote login without encryption.",
    protocols: ["Telnet", "TCP", "Port 23"],
    example:
      "Legacy network devices."
  },

  {
    title: "SMTP",
    description:
      "Used for sending emails.",
    protocols: ["SMTP", "TCP", "Port 25"],
    example:
      "Sending mail from Gmail."
  },

  {
    title: "POP3",
    description:
      "Downloads emails.",
    protocols: ["POP3", "TCP", "Port 110"],
    example:
      "Receiving emails."
  },

  {
    title: "IMAP",
    description:
      "Synchronizes emails across devices.",
    protocols: ["IMAP", "TCP", "Port 143"],
    example:
      "Accessing the same mailbox from laptop and phone."
  },

  {
    title: "DNS",
    description:
      "Converts domain names into IP addresses.",
    protocols: ["DNS", "UDP/TCP", "Port 53"],
    example:
      "google.com → IP Address"
  },

  {
    title: "DHCP",
    description:
      "Automatically assigns IP addresses.",
    protocols: ["DHCP", "UDP", "Ports 67/68"],
    example:
      "Router assigning IP."
  },

  {
    title: "SNMP",
    description:
      "Network monitoring protocol.",
    protocols: ["SNMP", "UDP", "Port 161"],
    example:
      "Monitoring routers."
  },

  {
    title: "LDAP",
    description:
      "Directory service protocol.",
    protocols: ["LDAP", "TCP", "Port 389"],
    example:
      "Microsoft Active Directory."
  },

  {
    title: "RDP",
    description:
      "Remote Desktop Protocol.",
    protocols: ["RDP", "TCP", "Port 3389"],
    example:
      "Remote Windows login."
  },

  {
    title: "SMB",
    description:
      "File and printer sharing.",
    protocols: ["SMB", "TCP", "Port 445"],
    example:
      "Shared folders."
  },

  {
    title: "NTP",
    description:
      "Synchronizes system clocks.",
    protocols: ["NTP", "UDP", "Port 123"],
    example:
      "Time synchronization."
  },

  {
    title: "ICMP",
    description:
      "Used for Ping and diagnostics.",
    protocols: ["ICMP"],
    example:
      "Ping command."
  }
];
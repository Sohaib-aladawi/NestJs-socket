<img width="100%" alt="Real-time Chat" src="https://capsule-render.vercel.app/api?type=waving&color=0:1e1b4b,50:7c3aed,100:e0234e&height=200&section=header&text=Real-time%20Chat&fontSize=46&fontColor=ffffff&fontAlignY=35&desc=NestJS%20%2B%20Socket.IO&descSize=18&descAlignY=55&animation=fadeIn" />

<div align="center">

<img alt="NestJS" src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" />
<img alt="Socket.IO" src="https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white" />
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img alt="WebSockets" src="https://img.shields.io/badge/WebSockets-4F46E5?style=for-the-badge&logo=socketdotio&logoColor=white" />

<p><i>A small group chat built to practise WebSockets in NestJS.</i></p>

</div>

## ✨ Features

- ⚡ **Instant messages:** every message reaches everyone else in the chat right away
- 👋 **Join and leave alerts:** others see when a user joins or leaves
- 🕒 **Timestamps:** each message carries the time it was sent
- 🌐 **Simple client:** a plain `index.html` page, no build step

## 🔄 How it works

```mermaid
sequenceDiagram
    participant U1 as 🧑 User A
    participant G as NestJS ChatGateway (port 3002)
    participant U2 as 🧑 User B
    U1->>G: connect
    G-->>U2: user-join
    U1->>G: newMessage
    G-->>U2: reply (text, sender, timestamp)
    U1->>G: disconnect
    G-->>U2: user-leave
```

| Event | Direction | Meaning |
| :-- | :-- | :-- |
| `newMessage` | client → server | send a message |
| `reply` | server → others | a new message, with sender and time |
| `user-join` | server → others | someone joined |
| `user-leave` | server → others | someone left |

## 🛠️ Tech stack

<p align="center">
  <img alt="Tech stack" src="https://skillicons.dev/icons?i=nestjs,ts,nodejs,html" />
</p>

## 🚀 Getting started

```bash
git clone https://github.com/Sohaib-aladawi/NestJs-socket.git
cd NestJs-socket
npm install
npm run start:dev
```

Then open `index.html` in **two browser tabs** and start chatting 💬

## 👤 Author

<table>
  <tr>
    <td><img src="https://github.com/Sohaib-aladawi.png" width="80" alt="Sohaib Al-Adawi" /></td>
    <td>
      <b>Sohaib Al-Adawi</b><br />
      Full-stack web developer · Oman 🇴🇲<br />
      <a href="https://github.com/Sohaib-aladawi">GitHub</a> · <a href="https://linkedin.com/in/sohaib-aladawi">LinkedIn</a>
    </td>
  </tr>
</table>

<img width="100%" alt="" src="https://capsule-render.vercel.app/api?type=waving&color=0:e0234e,50:7c3aed,100:1e1b4b&height=100&section=footer" />

# How to use

## important!!!
YOU MUST INSTALL Oryx in server first

## server side
### 1. git clone the repo to your web server

### 2. update /js/config.js
var stream_url = "http://192.168.0.52:8080/rtc/v1/whep/?app=live&stream=livestream";

### 3. check it in browser
eg. http://192.168.0.52/player

### done

## client slide

### open player url
eg. http://192.168.0.52/player

## show it in full screen

### method 1: add a shoutcut:
"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --kiosk http://192.168.0.52/player/ --edge-kiosk-type=fullscreen

### method 2: add task
task scheduler -> create a task
Trigger: login
software: "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
param: --kiosk http://192.168.0.52/player/ --edge-kiosk-type=fullscreen
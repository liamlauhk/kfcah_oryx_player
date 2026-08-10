//stream_url is not included "app" and "steam", eg: app=live&stream=livestream
var stream_url = "http://192.168.0.52:18080/rtc/v1/whep/?app=live&stream=livestream";
var defealt_app_and_steam = "app=live&stream=livestream"
//for google chrome auto play policy, if you set it to true, auto play may not functional
var auto_mute = false; 
var error_refresh_time = 60; // in seconds
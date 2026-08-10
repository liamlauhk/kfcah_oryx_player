$(function(){
    var sdk = null; // Global handler to do cleanup when republishing.

    console.log("init:");
    console.log("stream_url: ", stream_url);

    var startPlay = function(start_Play_url) {
        $('#rtc_media_player').show();

        // Close PC when user replay.
        if (sdk) {
            sdk.close();
        }
        sdk = new SrsRtcWhipWhepAsync();

        // User should set the stream when publish is done, @see https://webrtc.org/getting-started/media-devices
        // However SRS SDK provides a consist API like https://webrtc.org/getting-started/remote-streams
        $('#rtc_media_player').prop('srcObject', sdk.stream);
        // Optional callback, SDK will add track to stream.
        // sdk.ontrack = function (event) { console.log('Got track', event); sdk.stream.addTrack(event.track); };

        // For example: webrtc://r.ossrs.net/live/livestream
        var url = start_Play_url;

        sdk.play(url, {
            videoOnly: $('#ch_videoonly').prop('checked'),
            audioOnly: $('#ch_audioonly').prop('checked'),
        }).then(function(session){
            $('#sessionid').html(session.sessionid);
            $('#simulator-drop').attr('href', session.simulator + '?drop=1&username=' + session.sessionid);
        }).catch(function (reason) {
            sdk.close();
            $('#rtc_media_player').hide();
            console.error(reason);
        });
    };

    $('#rtc_media_player').hide();
    var query = parse_query_string();
	console.log("query: ", query);
	
    $("#txt_url").val(
		stream_url
	);
	
    $("#btn_play").click(startPlay($("#txt_url").val()));

    // Never play util windows loaded @see https://github.com/ossrs/srs/issues/2732
    //if (query.autostart === 'true') {
	if (true) {
        $('#rtc_media_player').prop('muted', true);
        console.warn('For autostart, we should mute it, see https://www.jianshu.com/p/c3c6944eed5a ' +
            'or https://developers.google.com/web/updates/2017/09/autoplay-policy-changes#audiovideo_elements');
        window.addEventListener("load", function(){ startPlay(stream_url); });
    }


	$("#toolbar").hide();
});
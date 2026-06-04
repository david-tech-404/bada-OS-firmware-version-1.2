var divWidths = {idle:335};
var divHeights = {idle:94};

//Widget Common/Default Image Preloads
preloadImages = 
    [   
		'images/txt_search.png' , 
		'images/idle/bg_idle.png'  ,
		'images/idle/btn_search_off.png' ,
		'images/idle/btn_search_on.png'
    ] ;

function preWidgetInit()
{
    var defaultFullHeight = 762;
      
	setScroll(false);
	
	resizeWindow(divWidths.idle,divHeights.idle);
	document.getElementById("idle").style.display = "block";
	
	var objPreloader = new WidgetImagePreloader();

	objPreloader.AddImages(preloadImages);
	objPreloader.Start();

	el = document.getElementById("input_box");
	el.addEventListener("mouseup", txtClr, false);
	
}

function setScroll(val) {
	try {
		widget.window.setScroll(val);
	} catch(e) {}
}

function search()
{
    /*
     * 2010.03.31 이종소
     * 정책 변경으로 Notification 제거
     * 
    if ( !Notification.isChecked ) {
        Notification.exec( search );
        return;
    } Notification.isEndKeyStatus = false;
     */
	
	resizeWindow(divWidths.idle,divHeights.idle);
	
	var val = document.getElementById("input_box").value;
	
	val = toUTF8(val);
	
	var url=WidgetConfig.APIs["url"] + val;
	openURL(url);
	reset();
	
}

function openURL(url){
	try{
		widget.openURL(url);
	}catch(e){
		window.location.href = url;
	}
}

function txtClr(){
	document.getElementById("bgInput").style.background = "none";
}

function reset(){
    document.getElementById("input_box").value = "";
    document.getElementById("bgInput").style.background = "url('images/txt_search.png') no-repeat 5px 18px";
}
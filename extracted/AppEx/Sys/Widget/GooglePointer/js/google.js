var divWidths = {idle:340};
var divHeights = {idle:266};

var mcc = "";
var userAgent = "";

var deviceCode = WidgetConfig.deviceCode;

function init() {
	        
	setScroll(false);
	
	mcc = getMcc();
	userAgent = navigator.userAgent;
		
	/**실제 폰에서 내려받아지는 UA코드 예**/
	//userAgent = "Mozilla/5.0 (SAMSUNG; SAMSUNG-GT-S8500/S8500SXJD1; U; Bada/1.0; en-us) AppleWebKit/533.1 (KHTML, like Gecko) Dolfin/2.0 Mobile  WVGA SMS-MMS/1.2.0 OPN-B";	

	resizeWindow(divWidths.idle,divHeights.idle);
}

function setScroll(val) {
	try {
		widget.window.setScroll(val);
	} catch(e) {}
}

function search(){
	
	document.getElementById("btnSearch").src = "images/common/btn_search_on.png";
	
	var value = document.getElementById("input_box").value;

	value = toUTF8(value);
	
	var url = WidgetConfig.APIs["default_search"];
	
	if(userAgent.indexOf(deviceCode+"MN") >-1){
		url = WidgetConfig.APIs["H3G_UK_Search"];
	}else if(userAgent.indexOf(deviceCode+"SX") >-1){
		url = WidgetConfig.APIs["H3G_IE_Search"];
	}else if(userAgent.indexOf(deviceCode+"NS") >-1){
		url = WidgetConfig.APIs["H3G_AU_Search"];		
	}else if((userAgent.indexOf(deviceCode+"NE") >-1) && (mcc==234 || mcc==235)){
		url = WidgetConfig.APIs["H3G_UK_Search"];
	}else if((userAgent.indexOf(deviceCode+"NE") >-1) && mcc==272){
		url = WidgetConfig.APIs["H3G_IE_Search"];
	}else if(userAgent.indexOf(deviceCode+"AC") >-1){
		url = WidgetConfig.APIs["vodafone_UK_Search"];
	}else if((userAgent.indexOf(deviceCode+"BU") >-1) && (mcc==234 || mcc==234)){
		url = WidgetConfig.APIs["vodafone_UK_Search"];		
	}else if((userAgent.indexOf(deviceCode+"BU") >-1) && mcc==222){
		url = WidgetConfig.APIs["vodafone_IT_Search"];		
	}else if((userAgent.indexOf(deviceCode+"BU") >-1) && mcc==214){
		url = WidgetConfig.APIs["vodafone_ES_Search"];
	}else if((userAgent.indexOf(deviceCode+"BU") >-1) && mcc==262){
		url = WidgetConfig.APIs["vodafone_DE_Search"];
	}else if((userAgent.indexOf(deviceCode+"BU") >-1) && mcc==202){
		url = WidgetConfig.APIs["vodafone_GR_Search"];
	}else if((userAgent.indexOf(deviceCode+"BU") >-1) && mcc==268){
		url = WidgetConfig.APIs["vodafone_PT_Search"];		
	}else if((userAgent.indexOf(deviceCode+"BU") >-1) && mcc==272){
		url = WidgetConfig.APIs["vodafone_IE_Search"];
	}else if((userAgent.indexOf(deviceCode+"BU") >-1) && mcc==204){
		url = WidgetConfig.APIs["vodafone_NL_Search"];						
	}
			
	url = url+value;

    resizeWindow(divWidths.idle,divHeights.idle);

	setTimeout(function () {
		open_url(url);
		document.getElementById("btnSearch").src = "images/common/btn_search_off.png";
		document.getElementById("input_box").value = "";
		document.getElementById("defaultText").style.display = "block";
	},500);
	
}
function map(){

	var url = WidgetConfig.APIs["map"];
	open_url(url);
}

function mail(){

	var url = WidgetConfig.APIs["default_mail"];
	
	/* URL redirect하는 이슈가 있어 원래 삼성의 것으로 원복	
	if(userAgent.indexOf(deviceCode+"MN") >-1){
		url = WidgetConfig.APIs["H3G_UK_mail"];
	}else if(userAgent.indexOf(deviceCode+"SX") >-1){
		url = WidgetConfig.APIs["H3G_IE_mail"];
	}else if((userAgent.indexOf(deviceCode+"NE") >-1) && (mcc==234 || mcc==235)){
		url = WidgetConfig.APIs["H3G_UK_mail"];
	}else if((userAgent.indexOf(deviceCode+"NE") >-1) && mcc==272){
		url = WidgetConfig.APIs["H3G_IE_mail"];
	}
	*/
	
	open_url(url);
}


function open_url(value) 
{
 	  try {
   		widget.openURL(value);
	  } catch(e) {
	   	window.location.href = value;
	  }
}

function txtClr()
{
	document.getElementById("defaultText").style.display = "none";
}

function onKeyDown(e){
   	var strSearchKey = document.getElementById("input_box").value; 
	if( event.keyCode == 13){
		setTimeout('search()',300);
     }else{
     	return;
     }
}
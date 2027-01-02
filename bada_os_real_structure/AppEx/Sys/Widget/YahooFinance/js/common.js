var globals = new Object();
globals.timerId;//httpRequest Timer Id
globals.runningRequest;//now running Request
globals.runningMethod;//now running Method - network error >> retry 
globals.isNetwork;
globals.isRunning = false;	//중복 클릭으로 인한 오류 발생 방지 위함, 기본적으로는 hideRefreshOrNetworkError 에서 초기화

var hideRefreshScrollOFF=false;

function setHideRefreshScrollOFF(val){
	hideRefreshScrollOFF = val;
} 
// ex) getXMLHTTPRequest("http://127.0.0.1",sayHello), >> startRefresh : ON 
//     getXMLHTTPRequest("http://127.0.0.1",sayHello,'OFF') 
function getXMLHTTPRequest(url,callback,startRefresh){
	if(startRefresh != 'OFF'){
		showRefresh();
	}
	globals.runningRequest = new cRequest(url, callback, startRefresh);
}

// ex) getXMLHTTPRequest("http://127.0.0.1",sayHello,body) >> startRefresh : ON 
//     getXMLHTTPRequest("http://127.0.0.1",sayHello,body,'OFF') 
function getXMLHTTPRequestPost(url,callback,body,startRefresh){
	if(startRefresh != 'OFF'){
		showRefresh();
	}
	globals.runningRequest = new cRequest(url, callback, startRefresh, 'POST', body);
}


function mustCallAfterNotify(){//must call after notify() 
	 window.document.location="#top";
}

/***************************************************
 * *************** Show Hide Layer Module ***********
 * *************************************************/

function showLayer(id){

	document.getElementById(id).style.display = "block";	
}
function hideLayer(id){

	try{
   		document.getElementById(id).style.display = "none";
	}catch(e){}
}



var nextExecFunc;
var nextExecTimer = null;
function showMessagePopup( rqMsg, rqNextExecFunc ) {
    
    if ( isClosing ) return;
    
    nextExecFunc = null;
    try {
    	if ( nextExecTimer ) {
                clearTimeout(nextExecTimer);
                nextExecTimer = null;
    	}
    } catch (e) { }
    
    var hideDelayTime = 3;
    
    var msg = ( rqMsg && rqMsg != "" ) ? rqMsg : "";
    document.getElementById("messagePopupText").innerHTML = msg;
    
    showRefreshOrNetworkError( "messagePopup" );
    
    if ( rqNextExecFunc ) {
        nextExecFunc = rqNextExecFunc;
        nextExecTimer = setTimeout( function() { hideRefreshOrNetworkError( "messagePopup" ); eval( nextExecFunc ); }, hideDelayTime * 1000 );
    } else {
        nextExecTimer = setTimeout( function() { hideRefreshOrNetworkError( "messagePopup" ); }, hideDelayTime * 1000 );
    }

}

	
function showRefresh(){
	showRefreshOrNetworkError("refresh");
}	

var hideRefreshTimerId;	
function hideRefreshWithDelay(milsecs,cancelYN){
 	 
	hideRefreshTimerId = setTimeout(function () { hideRefresh(cancelYN, milsecs,"N"); },milsecs);
}	

function hideRefresh(cancelYN, milsecs,setScrollYN){
	if(hideRefreshTimerId && milsecs){
		clearTimeout(hideRefreshTimerId);
		hideRefreshTimerId = null;
	}
			
	hideRefreshOrNetworkError("refresh",null,cancelYN,setScrollYN);
}	

function showRefreshOrNetworkError(id){
	
	if ( getCurrent() == "idle" ) {
	    
	    if ( id == "refresh" ) {
	        showLayer("idleRefreshBg");
	        showLayer("idleRefresh");
	        refressh_animation.start("idleRefresh_img");
	        return;
	    }
	    
	    if ( id == "networkerror" ) {
	        showLayer("idle_networkerror");
	        return;
	    }
	    
	    if ( id == "accesserror" ) {
	        showLayer("idle_accesserror");
	        return;
	    }
	    
	    showLayer("idle_blank");
	    
	} else {
	    
	    if(id != "refresh") showLayer("refreshBg");
		else {
			showLayer("refreshBg2");
			refressh_animation.start("ani_refresh");
		}
	    
	}
	
	showLayer(id);
	
	if(id == "refresh"){
	    document.getElementById(id).style.top = "353px";
	    document.getElementById(id).style.left = "115px";
	    return;
	}
		
	var scrollWidth = document.getElementById(id).scrollWidth;
	var scrollheight = document.getElementById(id).scrollHeight;
	
	document.getElementById(id).style.top = "50%";
	document.getElementById(id).style.left = "50%";
	
	scrollWidth = scrollWidth/2;
	scrollheight = scrollheight/2;
	
	document.getElementById(id).style.marginLeft = "-"+scrollWidth+"px";
	document.getElementById(id).style.marginTop = "-"+scrollheight+"px";
	
	//v0.4 modify
	if(id == "networkerror" || id == "accesserror" || id=="messagePopup") {
	    if ( getCurrent() == "detail" ) Chart.viewNoChartMode();
	}
}


function hideRefreshOrNetworkError(id,resizeYN,cancelYN,setScrollYN){

	globals.isRunning = false;

	hideLayer("idle_blank");
	if((getCurrent() != "idle" && getCurrent() != "main") || id != "refresh" ) hideLayer("idleRefreshBg");
	if(id != "refresh") globals.updateFlag = false;
	hideLayer("idleRefresh");
	hideLayer("refreshBg");
	hideLayer("refreshBg2");

	refressh_animation.stop();
	
    hideLayer("idle_networkerror");
    hideLayer("idle_accesserror");
    
	hideLayer(id);
	
	if( id == "refresh" && cancelYN == "Y" ){
		try	{
			window.widget.error.notify(1);
		} catch(e) { }		
	}
	
}




/***************************************************
 * ******** Cancel, Error, Retry Module ************
 * *************************************************/

function goCancel() {
	if(globals.timerId) {
		clearTimeout(globals.timerId);
		globals.timerId= null;
	}
	try {
	    if ( globals.runningRequest ) {
	        globals.runningRequest.req.abort();	        
	    }
	} catch (e) {}
	
	hideRefresh("Y");
}

function goCancelNetWorkError() {
	hideRefreshOrNetworkError('networkerror');
	updateFlag = false;
}

function goCancelAccessError() {

	hideRefreshOrNetworkError('accesserror');
	updateFlag = false;
}

function goCancelMsgError() {
	hideRefreshOrNetworkError('msgError');
}

//network Error >> retry
function retry() {
	hideRefreshOrNetworkError('networkerror','N');
	if(globals.runningMethod !=null  ) {
		showRefresh();
		setTimeout(function () { globals.runningMethod.call(); },500);
	}
}

function showNetworkError() {
	if(document.getElementById("refresh").style.display == "block"){
		hideRefreshOrNetworkError('refresh','N');
	} else {
		hideRefreshOrNetworkError('refresh');
	}
	showRefreshOrNetworkError('networkerror');
	
    nextExecFunc = null;
    try {
    	if ( nextExecTimer ) {
            clearTimeout(nextExecTimer);
            nextExecTimer = null;
    	}
    } catch (e) { }
	nextExecTimer = setTimeout( function() { hideRefreshOrNetworkError( "networkerror" ); }, 3 * 1000 );

	updateFlag = false;
	
	//showMessagePopup( GetMessage("Network connection error") );	

}

function showAccessError() {
	if(document.getElementById("refresh").style.display == "block"){
		hideRefreshOrNetworkError('refresh','N');
	} else {
		hideRefreshOrNetworkError('refresh');
	}
	showRefreshOrNetworkError('accesserror');
}

function openURL(url){

	try{
		widget.openURL(url);
	}catch(e){
		//window.open(url,"openWindow");
		location.href = url;
	}		
}
function setScroll(val) {
	try {
		widget.window.setScroll(val);
	} catch(e) {}
}


var PreferenceForKeyPrefix = "KEY_";

var pcPrefrenceForkey = new Object();
function setPreferenceForKey(value, varName) {
	try{
        widget.setPreferenceForKey( value, PreferenceForKeyPrefix + varName );
	}catch(e){
        pcPrefrenceForkey[ PreferenceForKeyPrefix + varName ] = value;
	}
}
 
function getPreferenceForKey(varName) {
	var retValue;
	try {
        return widget.preferenceForKey( PreferenceForKeyPrefix + varName );
	} catch(e){
        retValue = pcPrefrenceForkey[ PreferenceForKeyPrefix + varName ];
        if(retValue == undefined || retValue == null){
           retValue = "";
        }
        return retValue;
	}
}


function getLanguage(){
	try {
		var languageOrganization = /^(en|de|fr|it|es|nl|pt|pl|ga)$/;	
		var language = window.widget.sysInfo.getLanguage();
		return ( languageOrganization.test( language ) ) ? language : "en";
	} catch(e) {
		return "en"; 	
	}
}

function getCurrent() {
	return navi.naviStack[navi.naviStack.length-1];
}

function setSize(){	

    if(getCurrent() == "idle"){
        resizeWindow(divWidths["idle"],divHeights["idle"]);	
    }else{
    	resizeWindow(eval("globals.maxWidth"),eval("globals.maxHeight"));
    }
}

var resizeDelayTimerId;
function resizeMeWithDelay(id, milsecs, refreshYN){
	resizeDelayTimerId  = setTimeout(function () { resizeMe(id, refreshYN, milsecs); },milsecs);
}

function resizeMe(id, refreshYN, milsecs){
	if(resizeDelayTimerId && milsecs){
		clearTimeout(resizeDelayTimerId);
		resizeDelayTimerId = null;
	}	
		
	if( id == "idle"){
		resizeWindow(divWidths.idle, divHeights.idle);
	}else {
		resizeWindow(maxScreenWidth, maxScreenHeight);
	}
}

function resizeWindow(width,height){

	try{
		widget.window.resizeWindow(Number(width), Number(height));
	}catch(e){
		//window.resizeTo(Number(width), Number(height));
	}
}

function getSimInfo(){
	try {
		
        var MccMnc = widget.sysInfo.SIM.getMccMnc();
        if(MccMnc == null || MccMnc == ""){
        	return false;        	
        }else{
        	Mcc = MccMnc.substr(0,3);
        	Mnc = MccMnc.substr(3);
        	return true;
        	
        }
    } catch(e){
    	
    	return false;    	
    }
} 

/**********************************************************************************************/
/*										xml data 체크										  */
/**********************************************************************************************/

var procXmlNode = {
	
	xmlObj		: null,	// object element
	tagName		: null,	// xml object tag name
	nsName		: null,	// xml namespace
	nodeNum		: null,	// xml object node number
	attName		: null,	// xml node attribute name
	
	/**
	 * 변수를 초기화 한다.
	 */
	initVariable : function(){
		
		this.xmlObj = null;
		this.tagName = null;
		this.nsName = null;
		this.nodeNum = null;
		this.attName = null;
	},
	
	/**
	 * 필수 항목 체크, parameter 성격에 따른 변수 설정
	 * 
	 * @param {object} xml object element 
	 * @param {string} tagName xml object tag name
	 * @param {string} nsName  xml namespace
	 * @param {string} nodeNum  xml node number
	 * @return {string} 결과 문자열
	 */
	init : function(xmlObj,tagName,nsName,nodeNum){
		
		if(this.isNull(xmlObj) || this.isNull(tagName)){
			return "";
		}
		
		this.xmlObj = xmlObj;
		this.tagName = tagName;
		
		if(this.isNull(nsName)){
			this.nsName = null;
			this.nodeNum = 0;
		}else{
			this.nsName = nsName;
			
			if(typeof(nsName) == "number"){
				this.nodeNum = Number(nsName);
			}else{
				this.nodeNum = this.isNull(nodeNum) ? 0 : Number(nodeNum);
			}
		}
		
		return this.getXmlData();
	},
	
	/**
	 * 필수 항목 체크, attribute Name 세팅
	 * 
	 * @param {object} xml object element 
	 * @param {string} tagName xml object tag name
	 * @param {string} attName  xml node attribute name
	 * @param {string} nsName  xml namespace
	 * @param {string} nodeNum  xml node number
	 * @return {string} 결과 문자열
	 */
	initAttribute : function(xmlObj,tagName,attName,nsName,nodeNum){
		
		if(this.isNull(attName)){
			try{
				return xmlObj.getAttribute(tagName);
			}catch(e){
				return "";
			}
		}
		
		this.attName = attName;
		
		return this.init(xmlObj,tagName,nsName,nodeNum);
		
	},
	
	/**
	 * 요청 성격별 호출 함수 설정
	 *  
	 * @return {string} 결과 문자열
	 */
	getXmlData : function(){
		
		try{
			var returnVal = "";
	        	
        	if(this.nsName != null && typeof(this.nsName) != "number"){
        		       		
        		returnVal = this.isNull(this.attName) ? this.getXmlDataForNS() : this.getXmlAttributeForNS();
        		
        		if(returnVal == ""){
    				returnVal = this.isNull(this.attName) ? this.getXmlDataForTagName() : this.getXmlAttributeForTagName();
        		}
        	}else{
        		
        		returnVal = this.isNull(this.attName) ? this.getXmlDataForTagName() : this.getXmlAttributeForTagName();
        	}
        	
        	return returnVal;
	       
		}catch(e){
			return "";
		}
		
	},
	
	/**
	 * name space를 사용하는 xml node의 child data를 return 한다.
	 * 
	 * @return {string} xml data
	 */
	getXmlDataForNS : function(){
		
		try{
			return this.xmlObj.getElementsByTagNameNS(this.nsName,this.tagName)[this.nodeNum].firstChild.data;
		}catch(e){
			return "";
		}
	},
	
	/**
	 * xml node의 child data를 return 한다.
	 * 
	 * @return {string} xml data
	 */
	getXmlDataForTagName : function(){
		
		try{
			return this.xmlObj.getElementsByTagName(this.tagName)[this.nodeNum].firstChild.data;
		}catch(e){
			return "";
		}
		
	},
	
	/**
	 * name space를 사용하는 xml node의 attribute를 return 한다.
	 * 
	 * @return {string} xml data
	 */
	getXmlAttributeForNS : function(){
		
		try{
			return this.xmlObj.getElementsByTagNameNS(this.nsName,this.tagName)[this.nodeNum].getAttribute(this.attName);
		}catch(e){
			return "";
		}
	},
	
	/**
	 * xml node의 attribute를 return 한다.
	 * 
	 * @return {string} xml data
	 */
	getXmlAttributeForTagName : function(){
		
		try{
			return this.xmlObj.getElementsByTagName(this.tagName)[this.nodeNum].getAttribute(this.attName);
		}catch(e){
			return "";
		}
		
	},
	
	isNull : function(values) {
        if(!values || values == null ||( typeof(values) == "string" && this.trim(values) == "") || values == "undefined") {
            return true;
        }
        return false;
    },
    
    trim: function(str) {
        return str.replace(/^\s\s*/, "").replace(/\s\s*$/, "");
    }
}

function getXmlData(xmlObj,tagName,nsName,nodeNum){
	
	procXmlNode.initVariable();
	
	return procXmlNode.init(xmlObj,tagName,nsName,nodeNum);
}

function getXmlAttribute(xmlObj,tagName,attName,nsName,nodeNum){
	
	procXmlNode.initVariable();
	
	return procXmlNode.initAttribute(xmlObj,tagName,attName,nsName,nodeNum);
}

/**********************************************************************************************/
/*										반전 버튼												  */
/**********************************************************************************************/                                     

var procBtnReverse = {
	
	delayTime		:	300, //v0.4 modify
	runningBtn		:	null,
	runningMethod	:	null,
	runningBtnFlag	:	false,
	
	returnClickBtn	:	null,
	returnClick		:	null,
	
	btnClickTimer	:	null,
	btnStyleTimer	:	null,
	
	end : function(){
		
		if(this.runningBtnFlag){
			
			clearTimeout(btnClickTimer);
			clearTimeout(btnStyleTimer);
			
			procBtnReverse.returnStyle();
		}
	},
	
	
	init : function(btnObj){

		if(!btnObj){
			return;
		}

		if(this.runningBtnFlag){
			
			try{
			
				// 같은 버튼 클릭
				if(btnObj.getAttribute("onclick") == ""){
					return;
				}
				
				this.returnClickBtn = btnObj;
				this.returnClick = btnObj.getAttribute("onclick");
				btnObj.setAttribute("onclick","");
			
				return;
			}catch(e){
				return;
			}
    	}
    
    	this.runningBtnFlag = true;
		
		this.runningBtn = btnObj;
		this.runningMethod = btnObj.getAttribute("onclick");
		btnObj.setAttribute("onclick","");
		
		this.reverseStyle();
		
	},
	
	reverseStyle : function(){
		
		switch(this.runningBtn.tagName){
			
			case "img"	: 
			case "IMG"	:
				var imgsrc = this.runningBtn.getAttribute("src");
				
                //setting창 버튼 반전
		        if(this.runningBtn.id == 'scrollId'){
		            imgsrc = imgsrc.replace(".png","_focus.png");
		        }else{
                    imgsrc = imgsrc.replace("off.png","on.png");
		        }
		        
            	this.runningBtn.setAttribute("src",imgsrc);
            	break;
            	
            default		:
            	var objClassName = this.runningBtn.getAttribute("class");

		        // idle부분
		        if(this.runningBtn.id == 'leftbtn'){
		        	document.getElementById("leftImg").src = "images/common/arrow_left_on.png";
		        }else if(this.runningBtn.id == 'rightbtn'){
		        	document.getElementById("rightImg").src = "images/common/arrow_right_on.png";
		        }else{
		        	objClassName += " on";
		        }
		        
            	this.runningBtn.setAttribute("class",objClassName);
            	break;
		}
        
        btnClickTimer = setTimeout(this.runningMethod, this.delayTime);
        
        btnStyleTimer = setTimeout(function () {procBtnReverse.returnStyle();}, this.delayTime);
        
	},
	
	returnStyle : function(){
		
		switch(this.runningBtn.tagName){
			
			case "img"	: 
			case "IMG"	:
				var imgsrc = this.runningBtn.getAttribute("src");
				
                //setting창 버튼 반전
		        if(this.runningBtn.id == 'scrollId'){
		            imgsrc = imgsrc.replace("_focus.png", ".png");
		        }else{
                    imgsrc = imgsrc.replace("on.png","off.png");
		        }
		        
            	this.runningBtn.setAttribute("src",imgsrc);
            	break;
            
            default		:
            	var objClassName = this.runningBtn.getAttribute("class");    

		        // idle부분
		        if(this.runningBtn.id == 'leftbtn'){
		        	document.getElementById("leftImg").src = "images/common/arrow_left_off.png";
		        }else if(this.runningBtn.id == 'rightbtn'){
		        	document.getElementById("rightImg").src = "images/common/arrow_right_off.png";
		        }else{
		        	objClassName = objClassName.replace(" on","");
		        }
	                    	
	            this.runningBtn.setAttribute("class",objClassName);
            	break;
			
		}
	    
	    
	    this.runningBtn.setAttribute("onclick",this.runningMethod);
	    
	    if(this.returnClickBtn != null){
		
			this.returnClickBtn.setAttribute("onclick",this.returnClick);
			this.returnClickBtn = null;
		}
	    
	    this.runningBtnFlag = false;
	}
}

function pressReverseBtn(btnObj){

    showLayer("idleRefreshBg");
    
    setTimeout( function() { hideLayer("idleRefreshBg"); }, procBtnReverse.delayTime );
    
	procBtnReverse.init(btnObj);
	
}

//이미지들 미리 로딩시키기
function preloadImg(arrImg){
	if(arrImg == null ){
		return;
	}

	var arr = arrImg.split(",");
	
	for(var i=0; i<arr.length; i++) {
	  image= new Image();
	  image.src = arr[i];		
	}
}

function toPriceFixVal(prcVal){
	
	var labelPrecision = 0;
	
	prcVal = Math.abs(prcVal);
	
	if( prcVal < 10 )
		labelPrecision = 2;//3;
	else if( prcVal < 100 )
		labelPrecision = 1;
	else
		labelPrecision = 0;
	
	return labelPrecision;
}

function commify(n) {
  var reg = /(^[+-]?\d+)(\d{3})/;
  n += '';

  while (reg.test(n)){
    n = n.replace(reg, '$1' + ',' + '$2');
  }

  return n;
}

function getVolumeCharacterFlag(volume){
    
    var newVolume = 0;
    var flag = "";        
    volume = Number(volume);
    
    if(volume > 0){
        flag = "";
    }else if(volume > 0){
        flag = "-";            
    }
    
    volume = Math.abs(volume);
    
    if(volume > 999999){
    	newVolume = Math.floor(volume / 1000000);
    	newVolume = newVolume+"M";
    }else if(volume > 999){
    	newVolume = Math.floor(volume / 1000);	    	
    	newVolume = newVolume+"K";
    }else{
        newVolume = volume;	        
    }
    
    newVolume = flag+newVolume;
    
    return newVolume;
}

/**
 *  IMEI 정보 호출
 *  2009. 07. 23 추가 by netville16
 */
function getUniqueVal()
{
    var UniqueVal = "";
    
    try {
        
        UniqueVal = getPreferenceForKey( "UNIQUE_IMEI_VAL" );
        
        if ( !UniqueVal || UniqueVal == "" || UniqueVal == "null" ) {
            
            try {
                
             UniqueVal = widget.sysInfo.getHashedIMEI(); //32자리의 영문혼합 스트링
             
             //API에서 null이 넘어오는 경우 있음..
             if ( !UniqueVal || UniqueVal == "" || UniqueVal == "null" ){
                 var randomVal = Math.random();
                 if ( randomVal < 0.1 ) randomVal += 0.1;
                 UniqueVal = String( Math.floor( randomVal * 10000000000000 ) ); //13자리의 숫자 스트링
             }
              
            } catch (e) {
                
                var randomVal = Math.random();
                if ( randomVal < 0.1 ) randomVal += 0.1;
                UniqueVal = String( Math.floor( randomVal * 10000000000000 ) ); //13자리의 숫자 스트링
            }
            
            setPreferenceForKey( UniqueVal, "UNIQUE_IMEI_VAL" );    
        }
        
    } catch (e) { }
    
    return UniqueVal;
}


/**
 * Http parmeter값 String
 * Notification 에서 UserAgent값을 추출 후, parmeter값을 생성하여 리턴한다.
 * 
 */
function getBaseParam(){
    
    //2010.03.31 이종소, ua 값을 navigator.userAgent 에서 받으면서 기존 Noti 응답값을 사용하던 메소드 제거
	//var userAgent = Notification.getUserAgent();
 
	var userAgent = getUserAgent();
	var devtype = userAgent == "" ? WidgetConfig.Parameters.devtype : userAgent.replace(/^\s+|\s+$/g, "").replace("SAMSUNG-", "SAMSUNG ");	
	var deployver  = devtype + " " +WidgetConfig.Parameters.osversion; // 뒤에 붙이는 스트링 값은 폰마다 다르게 적용.
	
	return "<?xml version='1.0' encoding='utf-8'?><request devtype='" + devtype + "' deployver='" + deployver + "' app='" + WidgetConfig.Parameters.app + "' appver='" + WidgetConfig.Parameters.appver + "' api='" + WidgetConfig.Parameters.api + "' apiver='" + WidgetConfig.Parameters.apiver + "' acknotification='" + WidgetConfig.Parameters.acknotification + "'>";
}



/**
 * Browser 의 userAgent 값중 "/" 문자를 기준으로 제일 앞 단락값을 얻는다
 * 
 * ex)
 * full : SAMSUNG-SGH-T566/T566UVJA9/SHP/VPP/R5 Dolfin/1.5 SMM-MMS/1.2.0 profile/MIDP-2.1 configuration/CLDC-1.1
 * return : SAMSUNG-SGH-T566
 * 
 */
function getUserAgent() {
    
    try {
        //var uaValue = "SAMSUNG-SGH-T566/T566UVJA9/SHP/VPP/R5 Dolfin/1.5 SMM-MMS/1.2.0 profile/MIDP-2.1 configuration/CLDC-1.1";
        
        var uaValue = navigator.userAgent;
        var uaValueArr = ( uaValue && uaValue != "" ) ? uaValue.split( "/" ) : new Array();
        return ( uaValueArr.length > 0 ) ? uaValueArr[0] : "";
    } catch (e) {
        return "";
    }
}




/**
 * 기기의 유효사이즈를 추출한다
 * 
 * @param rqMethod 추출범위 ( hw, hh, ww, wh )
 * @return 유효사이즈
 */
function getWidgetFullmodeSize( rqMethod ) {
    
    var sizeArr = new Array();
    try {
        sizeArr = widget.getFullmodeSize().split(",");
    } catch (e) {
        sizeArr = "480,762,0,0".split(",");
    }
    
    var method = ( rqMethod && rqMethod != "" ) ? rqMethod : "full" ;
    
    if ( sizeArr && sizeArr.length == 4 ) {
        
        if ( method == "full" ) {
            return sizeArr.toString();
        } else if ( method == "hw" ) {
            return sizeArr[0];
        } else if ( method == "hh" ) {
            return sizeArr[1];
        } else if ( method == "ww" ) {
            return sizeArr[2];
        } else if ( method == "wh" ) {
            return sizeArr[3];
        } else {
            return sizeArr.toString();
        }
    } else {
        return "";
    }
}



/**
 * 기기의 indicator 색상을 추출한다
 * 
 * @param rqMethod 추출범위 ( r,g,b,a )
 * @return indicator 색상값
 */
function getIndicatorColor( rqMethod ) {
    
    var colorArr = new Array();
    try {
        colorArr = widget.getIndicatorColor().split(",");
    } catch (e) {
    	colorArr = "80,80,80,1".split(",");
    }
    
    var method = ( rqMethod && rqMethod != "" ) ? rqMethod : "full" ;
    
    if ( colorArr && colorArr.length == 4 ) {
        
        if ( method == "full" ) {
            return colorArr.toString();
        } else if ( method == "r" ) {
            return colorArr[0];
        } else if ( method == "g" ) {
            return colorArr[1];
        } else if ( method == "b" ) {
            return colorArr[2];
        } else if ( method == "a" ) {
            return colorArr[3];
        } else {
            return colorArr.toString();
        }
    } else {
        return "";
    }
    
}



function changeSpecialChar(txt){
       
       return txt.replace(/\'/ig, "&acute;");
}


/*
 * 기획서 v3.2 36page 참조
 */
function formatNumber(num,conf){
    var strNum = ''+num;
    
    if(typeof num != 'number' && Number(num) != 0){
        if(isNaN(num)) return num;
        num = Number(num);
    }else if(Number(num) == 0){
        return '0.00';
    }
    
    conf = conf || {};
    conf.format = conf.format || false;
    conf.abs = conf.abs || false;
    
    if(conf.abs) num = Math.abs(num);
	
	if(strNum.indexOf('.') == -1) return conf.format ? commify(num) : num;
	else {
	    if(strNum.indexOf('.') != -1) num = num.toFixed(2);
	    return conf.format ? commify(num) : num;
	}
}


var keyCode = new Object();
	keyCode.end = "";
	keyCode.back = "";
	keyCode.timechanged = "";
	
function addEventListener(funcID,callback){
	try {
		if(funcID == "widgetendkey"){
			keyCode.end = callback;
		}else if(funcID == "widgetbackkey"){
			keyCode.back = callback;
		}else if(funcID == "widgetlocaltimechanged"){
		    keyCode.timechanged = callback;
		}
		
		widget.addEventListener(funcID, callback, false);
	} catch (e) {
		window.onkeyup  = eventKey;
	}
}

function eventKey(){
	if(window.event.keyCode == 17){
		if(keyCode.back){
			eval(keyCode.back)();
		}
	}else if(window.event.keyCode == 16){
		if(keyCode.end){
			eval(keyCode.end)();
		}
	}else if(window.event.keyCode == 20){
		if(keyCode.timechanged){
			eval(keyCode.timechanged)();
		}
	}
}������DCB:   �  
   
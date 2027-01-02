var globals = new Object();
var pcPrefrenceForkey = new Object();

globals.timerId;//httpRequest Timer Id
globals.runningRequest;//now running Request
globals.AccuRunningRequest=null;//now running Request
globals.YahooRunningRequest=null;//now running Request
globals.ApRunningRequest=null;//now running Request
globals.runningMethod;//now running Method - network error >> retry 
globals.isNetwork;
globals.isRunning = false;  //중복 클릭으로 인한 오류 발생 방지 위함, 기본적으로는 hideRefreshOrNetworkError 에서 초기화
globals.refreshCnt = 0;

var hideRefreshScrollOFF=false;

function setHideRefreshScrollOFF(val){
    hideRefreshScrollOFF = val;
} 
// ex) getXMLHTTPRequest("http://127.0.0.1",sayHello), >> startRefresh : ON 
//     getXMLHTTPRequest("http://127.0.0.1",sayHello,'OFF') 
function getXMLHTTPRequest(posValue, url,callback,startRefresh){
    if(startRefresh != 'OFF'){
        showRefresh(posValue);
    }
    
    if(posValue == "1"){
    	globals.AccuRunningRequest = null;
    	globals.AccuRunningRequest = new cRequest(posValue, url, callback, startRefresh);
    	
    }
    if(posValue == "2"){
    	globals.YahooRunningRequest = null;
    	globals.YahooRunningRequest = new cRequest(posValue, url, callback, startRefresh);
    }
    if(posValue == "3"){
    	globals.ApRunningRequest = null;
    	globals.ApRunningRequest = new cRequest(posValue, url, callback, startRefresh);
    }
}
	
// ex) getXMLHTTPRequest("http://127.0.0.1",sayHello,body) >> startRefresh : ON 
//     getXMLHTTPRequest("http://127.0.0.1",sayHello,body,'OFF') 
function getXMLHTTPRequestPost(posValue, url,callback,body,startRefresh){
    if(startRefresh != 'OFF'){
        showRefresh(posValue);
    }
    if(posValue == "1"){
    	globals.AccuRunningRequest = new cRequest(posValue, url, callback, startRefresh, 'POST', body);
    }
    if(posValue == "2"){
    	globals.YahooRunningRequest = new cRequest(posValue, url, callback, startRefresh, 'POST', body);
    }
    if(posValue == "3"){
    	globals.ApRunningRequest = new cRequest(posValue, url, callback, startRefresh, 'POST', body);
    }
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
    document.getElementById(id).style.display = "none"; 
}
    
var nextExecFunc;
function showMessagePopup( rqMsg, rqNextExecFunc ) {
    
    nextExecFunc = null;
    var hideDelayTime = 3;
    
    var msg = ( rqMsg && rqMsg != "" ) ? rqMsg : "";
    document.getElementById("messagePopupText").innerHTML = msg;
    
    showRefreshOrNetworkError( "messagePopup" );
    
    if ( rqNextExecFunc ) {
        nextExecFunc = rqNextExecFunc;
        setTimeout( function() { hideRefreshOrNetworkError( "messagePopup" ); eval( nextExecFunc ); }, hideDelayTime * 1000 );
    } else {
        setTimeout( function() { hideRefreshOrNetworkError( "messagePopup" ); }, hideDelayTime * 1000 );
    }

}

function showRefresh(){
    showRefreshOrNetworkError("refresh");
    //showRefreshOrNetworkError("refresh_"+posValue);
}   

var hideRefreshTimerId; 
function hideRefreshWithDelay(milsecs,cancelYN){
     
    hideRefreshTimerId = setTimeout(function () { hideRefresh(cancelYN, milsecs,"N"); },milsecs);
}   

function hideRefresh( cancelYN, milsecs,setScrollYN){
    
    if(hideRefreshTimerId && milsecs){
        clearTimeout(hideRefreshTimerId);
        hideRefreshTimerId = null;
    }
            
    //hideRefreshOrNetworkError("refresh_"+posValue,null,cancelYN,setScrollYN);
    hideRefreshOrNetworkError("refresh",null,cancelYN,setScrollYN);
}   

var seqLoading = null;
var seqTimeoutLoading = null;
var loadingIdx = 1;

function loadingImg(){
    loadingIdx++;
    
    if(loadingIdx == 9) loadingIdx = 1;
    
    document.getElementById("loadingImg").src = "images/common/widget_info_alarm_loading_connect_0"+loadingIdx+".png";
}

function loadingBarCheck(){
	
	if(document.getElementById("idleRefresh").style.display == "block"){
		abortAfter();
		reqAllAbort();		
	}
}

function abortAfter(){
	clearInterval(seqLoading);
	seqLoading = null;
	clearTimeout(seqTimeoutLoading);
	seqTimeoutLoading = null;
    document.getElementById("idleRefresh").style.display = "none";
    document.getElementById("idleRefreshBg").style.display = "none";	
	
	if(((document.getElementById("message_div_1").innerText).indexOf(GetMessage("Loading...")) != -1)&&(document.getElementById("message_div_1").style.display =="block")&&(document.getElementById("con_div_1").style.display !="block")){
		document.getElementById("message_div_1").innerHTML = "<table onclick=\"goDailyApp('weathersearch');\"><tr><td>"+GetMessage("No data")+"</td></tr></table>";
		showLayer("message_div_1");
		//showLayer("error_div_1");
	}
	if(((document.getElementById("message_div_2").innerText).indexOf(GetMessage("Loading...")) != -1)&&(document.getElementById("message_div_2").style.display =="block")&&(document.getElementById("con_div_2").style.display !="block")){
		 hideLayer("message_div_2");
		 showLayer("error_div_2");
	}
	if(((document.getElementById("message_div_3").innerText).indexOf(GetMessage("Loading...")) != -1)&&(document.getElementById("message_div_3").style.display =="block")&&(document.getElementById("con_div_3").style.display !="block")){
		 hideLayer("message_div_3");
		 showLayer("error_div_3");
	}
}

function showRefreshOrNetworkError(id){

    var curPage = getCurrent();
    if ( curPage == "idle" ) {

        if ( id.indexOf("refresh") >= 0 ) {
        	dailys.isRunning = true;
            globals.refreshCnt++;
            
            if(globals.refreshCnt > 1) return;
            
            clearInterval(seqLoading);
            seqLoading = null;
            loadingIdx = 0;
            
            showLayer("idleRefreshBg");
            
            seqLoading = setInterval( function() { loadingImg(); } , 150);
            document.getElementById("idleRefresh").style.display = 'block';
            seqTimeoutLoading = setTimeout( function(){loadingBarCheck();}, timeoutSecs*1000);
            return;
        }else if(id.indexOf("accesserror") >= 0){
            //hideLayer("con_div_1");
            //hideLayer("con_div_2");
            //hideLayer("con_div_3");
            //hideLayer("idleUpdateTime");
            //hideLayer("idleUpdateTimeAp");
            //hideLayer("idleUpdateTimeYah");
           
            if(document.getElementById("con_div_1").style.display !="block" && (document.getElementById("message_div_1").innerText).indexOf(GetMessage("Loading...")) != -1){
				 showLayer("message_div_1");
				 hideLayer("idleUpdateTime");
				 document.getElementById("message_div_1").innerHTML = "<table onclick=\"goDailyApp('weathersearch');\"><tr><td>"+GetMessage("No data")+"</td></tr></table>";
			}
			if(document.getElementById("con_div_2").style.display !="block"&&(document.getElementById("message_div_2").innerText).indexOf(GetMessage("Loading...")) != -1){
				 showLayer("con_div_2");
				 var saveXml = getCacheObject("marketListTemp");
				 setCacheObject( saveXml, "marketList" );
				 yahoo_idleLoad();
				 //yahoo_failLoad();
				 //hideLayer("idleUpdateTimeYah");				 
				// document.getElementById("message_div_2").innerHTML = "<table onclick=\"goDailyApp('stocksearch');\"><tr><td>"+GetMessage("No data")+"</td></tr></table>";
			}
			if(document.getElementById("con_div_3").style.display !="block"){
				 showLayer("message_div_3");
				 hideLayer("idleUpdateTimeAp");
				 document.getElementById("message_div_3").innerHTML = "<table onclick=\"goDailyApp('news_0');\"><tr><td>"+GetMessage("No data")+"</td></tr></table>";
			}     
            showLayer("idleRefreshBg");
            showLayer(id);
        }
        
    } else {
		
        showLayer("refreshBg");

    }
   
	if(id.indexOf("accnetworkerror") >= 0){
		showLayer("idleRefreshBg");
		
	}
	
    showLayer(id);
    
    var scrollWidth = document.getElementById(id).scrollWidth;
    var scrollheight = document.getElementById(id).scrollHeight;
    
    document.getElementById(id).style.top = "50%";
    document.getElementById(id).style.left = "50%";
    
    scrollWidth = scrollWidth/2;
    scrollheight = scrollheight/2;
    
    document.getElementById(id).style.marginLeft = "-"+scrollWidth+"px";
    document.getElementById(id).style.marginTop = "-"+scrollheight+"px";
    
    /*  
    if(curPage == "idle"){      
        
        if(idHeight > pageHeight){
            pageHeight = idHeight;
        }
        
        if(idWidth > pageWidth){
            pageWidth = idWidth;
        }
        
        resizeWindow(pageWidth,pageHeight);
        
    }

    document.getElementById(id).style.top = topMargin + "px";
    document.getElementById(id).style.left = leftMargin+"px";
    */  
}


function hideRefreshOrNetworkError(id, resizeYN,cancelYN,setScrollYN){
    

    
    var curPage = getCurrent();
		document.getElementById(id).style.display = "none";
    if(id == "refresh"){
    	globals.refreshCnt--;
    	
    	if(globals.refreshCnt > 0) return;
    	
    	globals.refreshCnt = 0;

        document.getElementById("refresh").style.display = "none";
		
        if(curPage == "idle"){
        	clearInterval(seqLoading);
        	seqLoading = null;
        	clearTimeout(seqTimeoutLoading);
        	seqTimeoutLoading = null;
            document.getElementById("idleRefresh").style.display = "none";
            if(document.getElementById("accnetworkerror").style.display !="block"){
            	document.getElementById("idleRefreshBg").style.display = "none";
            }
        }

    }else{
        if(curPage == "idle"){
            document.getElementById("idleRefresh").style.display = "none";
             if(document.getElementById("accnetworkerror").style.display !="block"){
            	document.getElementById("idleRefreshBg").style.display = "none";
             }
        }
    }
    
    dailys.isRunning = false;
    
    if(dailys.runningStartTime < dailys.lastChangeEventTime && dailys.isRunningBack == false){
    	//confirm("c1");
    	//idleLoad("GO", "N");
    	//return;
    }
    
    document.getElementById(id).style.display = "none";
    document.getElementById("refreshBg").style.display = "none";
    
    if(id == "refresh" && cancelYN =="Y"){
        try {
            window.widget.error.notify(1);
        }catch(E){}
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

    reqAllAbort();
    
    hideRefresh("Y");
    
    dailys.isRunning = false;
    
    if(dailys.runningStartTime < dailys.lastChangeEventTime && dailys.isRunningBack == false){
    	//idleLoad("GO", "N");
    	//return;
    }
    
}

function goCancelNetWorkError() {
    hideRefreshOrNetworkError('networkerror');
    //document.getElementById('error_cancel_'+posValue).setAttribute("class","btn_02 on");
    //setTimeout(
    //  function(){document.getElementById('error_cancel_'+posValue).setAttribute("class","btn_02");hideLayer("error_div_"+posValue);showLayer("con_div_"+posValue);}
    //,300);
}

function goCancelAccessError() {
    hideRefreshOrNetworkError('accesserror');
}

function goCancelMsgError() {
    hideRefreshOrNetworkError('messagePopup');
}

//network Error >> retry
function retry() {
    hideRefreshOrNetworkError('networkerror','N');
    if(getCurrent() == "search"){
        getSearch();
        return;
    }else{
        lastTimeUpdate();
    }
    
//  if(globals.runningMethod !=null  ) {
//      showRefresh();
//      setTimeout(function () { globals.runningMethod.call(); },500);
       
//  }
}

function showNetworkError(posValue) {
    if(document.getElementById("refresh").style.display == "block"){
        hideRefreshOrNetworkError("refresh",'N');
    } else {
        hideRefreshOrNetworkError("refresh");
    }
    
    if(posValue != ""){
    	if(posValue == "1"){
    		callbackmakeWdataXml(null);
    		return;
    	}
    	if(document.getElementById("con_div_"+posValue).style.display != "block"){
	        hideLayer("message_div_"+posValue);
	        hideLayer("con_div_"+posValue);
	        if(posValue == "2")hideLayer("quotesInfo");
        
	        showLayer("error_div_"+posValue);
    	}
    }else{
    	
        showRefreshOrNetworkError('networkerror');
    }

}

function showNetworkError_back(){
	try{
		globals.AccuRunningRequest.req.abort();
	}catch(e){}
	callbackmakeWdataXml_back(null);
}

function chkXmlData(){
	
}
function showAccessError(posValue) {

    if(document.getElementById("refresh").style.display == "block"){
        hideRefreshOrNetworkError('refresh','N');
    } else {
        hideRefreshOrNetworkError('refresh');
    }
    
  //  showLayer("con_div_"+posValue);
    
    showRefreshOrNetworkError('accesserror');
}

function showMsgError() {
    if(document.getElementById("refresh").style.display == "block"){
        hideRefreshOrNetworkError('refresh','N');
    } else {
        hideRefreshOrNetworkError('refresh');
    }
    showRefreshOrNetworkError('messagePopup');
}

/***************************************************
 * *********** Phone API Wrapper Module ************
 * *************************************************/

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
/*
function setCacheObject(value, varName) {
	try{
        pcPrefrenceForkey[ PreferenceForKeyPrefix + varName ] = value;
	}catch(e){
        pcPrefrenceForkey[ PreferenceForKeyPrefix + varName ] = value;
	}
}
 
function getCacheObject(varName) {
	var retValue;
	try {
         retValue = pcPrefrenceForkey[ PreferenceForKeyPrefix + varName ];
        if(retValue == undefined || retValue == null){
           retValue = "";
        }
        return retValue;
	} catch(e){
		
           retValue = "";
        return retValue;
	}
}*/
/**** Test****/

function setCacheObject(value, varName) {
    try {
        widget.setPreferenceForKey( value, PreferenceForKeyPrefix + varName );
    } catch(e) {
        setCookie(varName, value, 1);
    }
}


function getCacheObject(varName) {
    try {
        return widget.preferenceForKey(  PreferenceForKeyPrefix + varName );
    } catch(e) {
        return getCookie(varName);
    }
}


function getLanguage(){    
    try {
        var languageOrganization = /^(en|fr|de|nl|it|pt|es|pl|tr|ko|ga)$/;  //ga(Irish) 언어 추가 10.04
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
        resizeWindow(globals.maxWidth,globals.maxHeight);
    }
}

function g_setSize(width, height, fullscreen){
    if(fullscreen){
        window.moveTo(0, 0);
        window.resizeTo(screen.availWidth, screen.availHeight);
    } else {
        window.resizeTo(Number(width)+50, Number(height)+130);
    }
}

function resizeWindow(width,height){
    try{
        widget.window.resizeWindow(Number(width), Number(height));
    }catch(e){
        window.resizeTo(Number(width)+8, Number(height)+95);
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

var delayTime = 500;
var runningBtn;
var runningMethod;

var runningBtnFlag = false;

/**
 * 버튼 클릭시 클릭된 이미지로 변경 미 일정 시간후 실행될 function 설정
 * @param obj
 * @return
 */
function BtnPress(obj){
    
    if(runningBtnFlag){
        return;
    }
    
    runningBtnFlag = true;
    // p tag >> 하단 text btn
    // img btn
    // li tag >> list btn
    
    try{
        
        var eventClick = obj.onclick;

        obj.onclick = "";
        
        if(obj.tagName == "IMG" || obj.tagName == "img"){ // 버튼 이미지 
            var imgsrc = obj.src;
            imgsrc = imgsrc.replace("off.png","on.png");
            obj.src = imgsrc;
        }else if(obj.tagName == "P" || obj.tagName == "p"){
            var objClassName = obj.className;    
            objClassName += "_on"; 
            obj.className = objClassName;        
        }else if(obj.tagName == "LI" || obj.tagName == "li" ){
            obj.className += " here";
        }else if(obj.tagName == "DIV" || obj.tagName == "div"){
            obj.className += "_here";
        }else if(obj.tagName == "SPAN" || obj.tagName == "span"){
            obj.className = obj.className.replace("off","on");
        }       
        
        runningBtn = obj;
        runningMethod = eventClick;
        
        setTimeout(eventClick,delayTime);
    
        setTimeout(BtnClearStyle,delayTime);
    }catch(e){
        
    }
}

/**
 * 일정 시간후 원래 대로의 버튼 이미지로 색상 변경
 * @return
 */
function BtnClearStyle(){
    
    try{
   
        if(runningBtn.tagName == "IMG" || runningBtn.tagName == "img"){
            var imgsrc = runningBtn.src;
            imgsrc = imgsrc.replace("on.png","off.png");
            runningBtn.src = imgsrc;
        }else if(runningBtn.tagName == "P" || runningBtn.tagName == "p"){
            var objClassName = runningBtn.className;    
            objClassName = objClassName.replace("_on","");        
            runningBtn.className = objClassName;
        }else if(runningBtn.tagName == "LI" || runningBtn.tagName == "li"){
            runningBtn.className = runningBtn.className.replace(" here","");
        }else if(runningBtn.tagName == "DIV" || runningBtn.tagName == "div"){
            runningBtn.className = runningBtn.className.replace("_here","");  
        }else if(runningBtn.tagName == "SPAN" || runningBtn.tagName == "span"){
            runningBtn.className = runningBtn.className.replace("on","off");
        }  
        
        runningBtn.onclick = runningMethod;
    }catch(e){
        
    }
    
    runningBtnFlag = false;
}

/**
 * 화면 표지시 버튼을 초기 설정으로 변경한다.
 * @param objId
 * @param classOrSrc
 * @param onclick
 * @return
 */
function setStaticBtn(objId,classOrSrc,onclick){
    
    var btnObj = document.getElementById(objId);
    
    btnObj.onclick = onclick;
    
    if(btnObj.tagName == "IMG" || btnObj.tagName == "img"){
        btnObj.src = classOrSrc;        
    }else{
        btnObj.className = classOrSrc;
    }
}

/**
 * xml data 유효성 체크
 */
function chkXmlData(xmlObj){
    
    if(StringTools.isNull(xmlObj)){
        
        return "";           
        
    }else{
        return xmlObj.data;
    }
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

/**********************************************************************************************/
/*                                      xml data 체크                                       */
/**********************************************************************************************/

var procXmlNode = {
    
    xmlObj      : null, // object element
    tagName     : null, // xml object tag name
    nsName      : null, // xml namespace
    nodeNum     : null, // xml object node number
    attName     : null, // xml node attribute name
    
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
/*                                      반전 버튼                                                 */
/**********************************************************************************************/                                     

var procBtnReverse = {
    
    delayTime       :   500,
    runningBtn      :   null,
    runningMethod   :   null,
    runningBtnFlag  :   false,
    
    returnClickBtn  :   null,
    returnClick     :   null,
    
    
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
        
        if( this.runningBtn.className == "btnBack"){
            imgsrc = this.runningBtn.firstChild.src;
            imgsrc = imgsrc.replace("off.png","on.png");
            this.runningBtn.firstChild.src = imgsrc;
        }
        
        switch(this.runningBtn.tagName){
            
            case "img"  : 
            case "IMG"  :
                var imgsrc = this.runningBtn.getAttribute("src");
                imgsrc = imgsrc.replace("off.png","on.png");
                this.runningBtn.setAttribute("src",imgsrc);
                break;
                
            case "P"    :
                var objClassName = this.runningBtn.getAttribute("class");    
                objClassName += "_on"; 
                this.runningBtn.setAttribute("class",objClassName);
                break;

            default     :
                var objClassName = this.runningBtn.getAttribute("class");    
                objClassName += " on"; 
                this.runningBtn.setAttribute("class",objClassName);
                break;
        }
        
        setTimeout(this.runningMethod, this.delayTime);
        
        setTimeout(function () {procBtnReverse.returnStyle();}, this.delayTime);
        
    },
    
    returnStyle : function(){
        if( this.runningBtn.className == "btnBack on"){
            imgsrc = this.runningBtn.firstChild.src;
            imgsrc = imgsrc.replace("on.png","off.png");
            this.runningBtn.firstChild.src = imgsrc;
        }
        
        switch(this.runningBtn.tagName){
            
            case "img"  : 
            case "IMG"  :
                var imgsrc = this.runningBtn.getAttribute("src");
                imgsrc = imgsrc.replace("on.png","off.png");
                this.runningBtn.setAttribute("src",imgsrc);
                break;
            
            case "P"    :
                var objClassName = this.runningBtn.getAttribute("class");    
                objClassName = objClassName.replace("_on","");
                this.runningBtn.setAttribute("class",objClassName);
                break;
                
            default     :
                var objClassName = this.runningBtn.getAttribute("class");    
                objClassName = objClassName.replace(" on","");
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
    procBtnReverse.init(btnObj);
    
}

/**********************************************************************************************
 * Indicator 영역 관련
 **********************************************************************************************/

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
        sizeArr = "240,381,0,0".split(",");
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
        colorArr = "192,192,192,1".split(",");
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
 *  IMEI 정보 호출
 *  2009. 07. 23 추가 by netville16
 */
function getUniqueVal()
{
    var UniqueVal = "";
    
    try {
        
        UniqueVal = getCacheObject( "UNIQUE_IMEI_VAL" );
        
        if ( !UniqueVal || UniqueVal == "" ) {
            
            try {
                
             UniqueVal = widget.sysInfo.getHashedIMEI(); //32자리의 영문혼합 스트링
              
            } catch (e) {
                
                var randomVal = Math.random();
                if ( randomVal < 0.1 ) randomVal += 0.1;
                UniqueVal = String( Math.floor( randomVal * 10000000000000 ) ); //13자리의 숫자 스트링
            }
            
            setCacheObject( UniqueVal, "UNIQUE_IMEI_VAL" );    
        }
        
    } catch (e) { }
    
    return UniqueVal;
}

function addEventListener(funcID,callback,Msg){
    try {
        widget.addEventListener(funcID, callback, Msg);
    } catch (e) {
    }
}

function changeSpecialChar(txt){
    
    return txt.replace(/\'/ig, "&acute;");
}

function getNowTimestamp(){
	var ts = new String();
	var d = new Date();
	ts = d.getTime().toString();
	//ts = ts.substr(0, ts.length - 3);
	return ts;
}

function time_stamp2Date(timestamp){
	var stringDate = new Date();
	//stringDate.setTime(timestamp + "000");
	stringDate.setTime(timestamp);
	return stringDate;
}

function reqAllAbort(){
	if(globals.AccuRunningRequest!=null&&!procXmlNode.isNull(globals.AccuRunningRequest.req)){
		try{
			globals.AccuRunningRequest.req.abort();
		}catch(e){}
	}
	if(globals.YahooRunningRequest!=null&&!procXmlNode.isNull(globals.YahooRunningRequest.req)){
		try{
			globals.YahooRunningRequest.req.abort();
		}catch(e){}
	}
	if(globals.ApRunningRequest!=null&&!procXmlNode.isNull(globals.ApRunningRequest.req)){
		try{
			globals.ApRunningRequest.req.abort();
		}catch(e){}
	}
	
	globals.AccuRunningRequest=null;
	globals.YahooRunningRequest=null;
	globals.ApRunningRequest=null;
}
/*
 * 기획서 v3.2 36page 참조
 */
function formatNumber(num,conf){
    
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
	var strNum = ''+num;
	
	if(strNum.indexOf('.') == -1) return conf.format ? commify(num) : num;
	else {
	    if(strNum.indexOf('.') != -1) num = num.toFixed(2);
	    return conf.format ? commify(num) : num;
	}
}���DCB:   �     
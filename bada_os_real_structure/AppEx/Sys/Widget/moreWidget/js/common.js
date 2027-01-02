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

//이미지들 미리 로딩시키기
function preloadImg(arrImg){
	if(arrImg == null ){
		return;
	}

	var arr = arrImg.split(",");

//var image = new Array();
	var image;
	for(var i=0; i<arr.length; i++) {
	  image= new Image();
	  image.src = arr[i];		
	}
	
}

/***************************************************
 * *************** Resize Module *******************
 * *************************************************/
var resizeDelayTimerId;
function resizeMeWithDelay(id, milsecs, refreshYN){
	resizeDelayTimerId  = setTimeout(function () { resizeMe(id, refreshYN, milsecs); },milsecs);
}

function resizeMe(id, refreshYN, milsecs){
	if(resizeDelayTimerId && milsecs){
		clearTimeout(resizeDelayTimerId);
		resizeDelayTimerId = null;
	}	

	var ch = document.documentElement.clientHeight;//widget window H size
    var cw = document.documentElement.clientWidth;//widget window W size

	var sh = document.getElementById(id).scrollHeight;//scroll height
	var sw = document.getElementById(id).scrollWidth;//scroll width

	if (refreshYN == "Y") {
		refreshHeight = document.getElementById("refresh").scrollHeight;
		refreshWidth = document.getElementById("refresh").scrollWidth;
	   
		sh = sh > refreshHeight ? sh:refreshHeight;
		sw = sw > refreshWidth ? sw:refreshWidth; 
	}

	sh = sh > globals.maxHeight ? globals.maxHeight:sh;
	sw = sw > globals.maxWidth ? globals.maxWidth:sw;

	if (cw != sw || ch != sh) resizeWindow(sw, sh);

	setScroll(true);
}
var nowWidth;
var nowHeight;
function resizeWindow(width,height){

    nowWidth = width;
    nowHeight = height;

    try{
		widget.window.resizeWindow(width,height);
	}catch(e){
		//window.resizeTo(width,height);
	}
}

/***************************************************
 * *************** Show Hide Layer Module ***********
 * *************************************************/

function showLayer(id){
	document.getElementById(id).style.display = "block";
}
function hideLayer(id){
    document.getElementById("blankLayer").style.display = "none";
	document.getElementById(id).style.display = "none";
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
    if (id != "refresh") {
        globals.isRunning = true;
    }
	setScroll(false);
	
	movePageTop();
	
	var curPage = getCurrent();

	if(curPage == "idle"){
	   document.getElementById("blankLayer").className = "idle_blank";
	}else{
	   document.getElementById("blankLayer").className = "main_blank";
	}
	document.getElementById("blankLayer").style.display = "block";
	
	var pageWidth = document.getElementById(curPage).scrollWidth;
	var pageHeight = document.getElementById(curPage).scrollHeight;
	
	document.getElementById(id).style.left = '-1000px';
	document.getElementById(id).style.display = 'block';
	
	
	var idWidth =  document.getElementById(id).scrollWidth;
	var idHeight =  document.getElementById(id).scrollHeight;
	
	var leftMargin = pageWidth - idWidth;
	
	// margin 계산
	if(leftMargin < 0){
		leftMargin = 0;		
	}else{
		leftMargin = Math.ceil(leftMargin/2);
	}
	
	document.getElementById(id).style.left = leftMargin+"px";	
	document.getElementById(id).style.top = defaultTopMargin+"px";
	
	resizeRefreshOrnetworkError(id);
	
}


function hideRefreshOrNetworkError(id,resizeYN,cancelYN,setScrollYN){
	if(hideRefreshScrollOFF){
		setScroll(false);
	}

	hideLayer(id);
	globals.isRunning = false;
	document.getElementById("blankLayer").style.display = "none";
	
	var sh = document.getElementById(navi.naviStack[navi.naviStack.length-1]).scrollHeight;//scroll height
    var ch = document.documentElement.clientHeight;//widget window H size
    resizeYN = resizeYN == null ?"Y":resizeYN;
    /* del resize
	if(resizeYN !='N' && sh < ch){
		resizeMe(navi.naviStack[navi.naviStack.length-1]);
	}*/
	setScroll(true);
	if(id == "refresh" && cancelYN =="Y"){
		try	{
			window.widget.error.notify(1);
		}catch(E){}		
	}
}

function resizeRefreshOrnetworkError(id){
	var curPage = getCurrent();
	var chgHeight;
	
	var pageWidth = document.getElementById(curPage).scrollWidth;
	var pageHeight = document.getElementById(curPage).scrollHeight;
	
	var idWidth =  document.getElementById(id).scrollWidth;
	var idHeight =  document.getElementById(id).scrollHeight;
	
	var chgWidth = pageWidth > idWidth?pageWidth:idWidth;
	
	if(pageHeight < idHeight + defaultTopMargin){
		chgHeight = idHeight + defaultTopMargin;
	}else{
		chgHeight = pageHeight;
	}
	
	if(nowWidth != chgWidth || nowHeight != chgHeight){
	    //setTimeout(function () {resizeWindow(chgWidth,chgHeight)}, 50);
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
	globals.runningRequest.req.abort();
	hideRefresh("Y");
}

function goCancelNetWorkError() {
	hideRefreshOrNetworkError('networkerror');
}

function goCancelAccessError() {
	hideRefreshOrNetworkError('accesserror');
}

function goCancelMsgError() {
    globals.isRunning = false;
    
	hideLayer("msgError");
	navi.back();
}

function goCancelBlankError() {
    document.getElementById("searchWord").value = tmpSearchWord;
    hideRefreshOrNetworkError('blankError');
}

function goCancelWordErrorr() {
    document.getElementById("idleSearchWord").value = "";
    document.getElementById("searchWord").value = tmpSearchWord;
    hideRefreshOrNetworkError('wordError');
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

}

function showAccessError() {
	if(document.getElementById("refresh").style.display == "block"){
		hideRefreshOrNetworkError('refresh','N');
	} else {
		hideRefreshOrNetworkError('refresh');
	}
	showRefreshOrNetworkError('accesserror');
}


/***************************************************
 * *********** Phone API Wrapper Module ************
 * *************************************************/

function openURL(url){
    if (globals.isRunning) return;
    
	try{
		widget.openURL(url);
	}catch(e){
		window.open(url,"openWindow");
	}	
}

function setScroll(val) {
	try {
		widget.window.setScroll(val);
	} catch(e) {}
}

function setPreferenceForKey(value, varName) {
	try {
		widget.setPreferenceForKey(value, varName);
	} catch(e) {}
}

function getPreferenceForKey(varName) {
	try {
		return widget.preferenceForKey(varName);
	} catch(e) {
		return null;
	}
}

function getLanguage_URL(){
	try {
		var language = window.widget.sysInfo.getLanguage();
		return language;
	} catch(e) {
		return "en";
	}
}

function getLanguage(){
	try {
		var languageOrganization = /^(en|de|fr|it|es|nl|pt|pl)$/;	
		var language = window.widget.sysInfo.getLanguage();
		return ( languageOrganization.test( language ) ) ? language : "en";
	} catch(e) {
		return "en"; 	
	}
}

function g_setSize(width, height, fullscreen)
{
	if(fullscreen)
	{
		window.moveTo(0, 0);
		window.resizeTo(screen.availWidth, screen.availHeight);
	} else {
		window.resizeTo(width, height);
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

/***********************************************************************************************
 * 위젯 메모리 체크
 ***********************************************************************************************/
/*
 * 위젯크기와 폰 메모리 체크
 */
function checkMemory(size){
    
    try{
        
        var widgetSize = size * 3.5;    //위젯크기의 3.5배
        var sysMemory = widget.sysInfo.memory.getMemoryAvailable();

        if(widgetSize < sysMemory){
            return true;
        }else{
            return false;
        }
        
    }catch(e){
        
        return true;
        
    }
}

/*
 * 위젯사이즈 체크창 닫기
 */
function goLaterSizeError(){
    
    hideRefreshOrNetworkError('sizeError');
    
}

/*
 * 위젯사이즈 체크창 닫고 어플리케이션 호출
 */
function goOkSizeError(){
    
    try{
        
        hideRefreshOrNetworkError('sizeError');
        widget.application.launcher.memoryStatusView();
        
    }catch(e){}
    
}

function movePageTop () {
    try {
        document.location.href = "#top";
    } catch(e) {
        document.body.scrollTop = 0;
    }
}

var procBtnReverse = {
		
	delayTime		:	500,
	runningBtn		:	null,
	runningMethod	:	null,
	runningBtnFlag	:	false,
	
	returnClickBtn	:	null,
	returnClick		:	null,
	
	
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
            	imgsrc = imgsrc.replace("off.png","on.png");
            	this.runningBtn.setAttribute("src",imgsrc);
            	break;

			case "li"   :
			case "LI"   :
			    var objClassName = this.runningBtn.getAttribute("class");    
            	objClassName += " on"; 
            	this.runningBtn.setAttribute("class",objClassName);
		        break;
            	            	
            default		:
            	var objClassName = this.runningBtn.getAttribute("class");    
            	objClassName += " on"; 
            	this.runningBtn.setAttribute("class",objClassName);
            	break;
		}
        
        setTimeout(this.runningMethod, this.delayTime);
        
        setTimeout(function () {procBtnReverse.returnStyle();}, this.delayTime);
        
	},
	
	returnStyle : function(){
		
		switch(this.runningBtn.tagName){
			
			case "img"	: 
			case "IMG"	:
				var imgsrc = this.runningBtn.getAttribute("src");
            	imgsrc = imgsrc.replace("on.png","off.png");
            	this.runningBtn.setAttribute("src",imgsrc);
            	break;
       
			case "li"   :
			case "LI"   :
            	var objClassName = this.runningBtn.getAttribute("class");    
	            objClassName = objClassName.replace(" on","");
	            this.runningBtn.setAttribute("class",objClassName);
				    
            default		:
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

/**
 *  IMEI 정보 호출
 *  2009. 07. 23 추가 by netville16
 */
function getUniqueVal()
{
    var UniqueVal = "";
    
    try {
        
        UniqueVal = getPreferenceForKey( "UNIQUE_IMEI_VAL" );
        
        if ( !UniqueVal || UniqueVal == "" ) {
            
            try {
                
             UniqueVal = widget.sysInfo.getHashedIMEI(); //32자리의 영문혼합 스트링
              
            } catch (e) {
                
                var randomVal = Math.random();
                if ( randomVal < 0.1 ) randomVal += 0.1;
                UniqueVal = String( Math.floor( randomVal * 10000000000000 ) ); //13자리의 숫자 스트링
            }
            
            setPreferenceForKey( UniqueVal, "UNIQUE_IMEI_VAL" );    
        }
        
    } catch (e) { }
    
    return UniqueVal;
}�DCB:   �     
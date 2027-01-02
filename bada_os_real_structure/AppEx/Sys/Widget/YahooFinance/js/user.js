// 국가별 css load
document.write( '<link href="./'+getLanguage()+'/css/common.css" type="text/css" rel="stylesheet" />' ) ;

var baseParam = { //요청 XML 상단
	common: ""			
};


var divWidths = {idle:407}; //idle resize 높이
var divHeights = {idle:400}; //idle resize 너비


//navi 모듈 초기화 함수 선언
var divInitMethod = {
    idle:"idleLoad",
    main:"mainLoad",
    detail:"",
    search:"searchLoad",
    editSearch:"editSearchLoad",
    deleteStock:"deleteStockLoad",
    changeOrders:"changeOrdersLoad",
    setting:"settingLoad",
    settingAutoRefresh:"settingAutoRefreshLoad"
};


//resize 한계치 lismore 480_800 ( 인디케이터 : 36px )
globals.maxWidth = '480'; 
globals.maxHeight = '800';

globals.updateFlag = false;

var updateFlag = false;

var rollingSymbol = ""; //idle 에 노출되고 있는 symbol ( rolling history 용 )
var rollingCounter = -1; //idle rolling index
var idleStockObjList = new Array();

var url; //데이터 요청 URL
var inTurn;
var g_scUpdateCheckd; //오토스크롤 설정값
var setUpdateTime; // 현재 선택된 setting update time
var reqSymbol = "";
var goUpdateTimer;

/**
 * body onload
 * 
 */
function pageInit() {
    setPreferenceForKey((new Date()).toUTCString(),"lastUpdateTime"); // 대기화면에서 활성화됐을경우 추가
    
    //컨텐츠 최대 높이
    var defaultFullHeight = "762";
    
    //기기의 위젯 사이즈를 구한후 스타일에 적용한다.
    setHeaderStyle(
        getWidgetFullmodeSize("hh") - defaultFullHeight,
        getIndicatorColor("r"),
        getIndicatorColor("g"),
        getIndicatorColor("b")
    );
    
    
    /*
     * 2010.03.31 이종소
     * 정책 변경으로 Notification, preview 제거
     * 
    if ( !Notification.isChecked ) {
        Notification.exec( pageInit );
        return;
    } Notification.isEndKeyStatus = false;
    
    document.getElementById("preview").style.display = "none"; //preview 레이어 숨김
     */
    
    
    // End Key 적용
    addEventListener( "widgetendkey", onClose );
    
    // Widget Local Time Change
    addEventListener( "widgetlocaltimechanged", onLocalTimeChanged );
    
    
    baseParam.common = getBaseParam();
    
     //요청 URL
    url = WidgetConfig.APIs["g_url"]+getUniqueVal();

    //설정된 업데이트 주기가 없다면 Default 값으로 설정
    if(procXmlNode.isNull(getPreferenceForKey("settingTime"))){
		setPreferenceForKey("0", "settingTime");
	}
	setUpdateTime = getPreferenceForKey("settingTime");

	//설정된 idle auto update 가 없다면 Default 값으로 설정
	g_scUpdateCheckd = getPreferenceForKey("SetScroll");
	if(procXmlNode.isNull(getPreferenceForKey("SetScroll"))){
        g_scUpdateCheckd= "off";
        setPreferenceForKey(g_scUpdateCheckd,"SetScroll");
	}
	
	//navi 모듈 실행
	navi.init("idle");
	
	navi.go("idle");
	
}


/**
 * 헤더의 스타일을 재정의 한다
 * 
 * @param rqDiffHeight 높이차이
 * @param rqBgColorR 배경색 R
 * @param rqBgColorG 배경색 G
 * @param rqBgColorB 배경색 B
 */
function setHeaderStyle( rqDiffHeight, rqBgColorR, rqBgColorG, rqBgColorB ) {
    
    var headerEleIdArr = [
            [ "header1", 77 ], //v0.4 modify
            [ "header2", 77 ], //v0.4 modify
            [ "header3", 77 ], //v0.4 modify
            [ "header4", 77 ],
            [ "header5", 77 ],
            [ "header6", 77 ],
            [ "header7", 77 ],
            [ "header8", 77 ] //v0.4 modify
    ];
    
    for ( var i=0; i<headerEleIdArr.length; i++ ) {
        var headerObj = document.getElementById( headerEleIdArr[i][0] );
        headerObj.style.height = ( headerEleIdArr[i][1] + rqDiffHeight ) + "px";
        headerObj.style.backgroundColor = "rgb(" + rqBgColorR + "," + rqBgColorG + "," + rqBgColorB + ")";
    }
}




var idleClockTimer; // idle clock timer id

/**
 * idle clock
 * 
 */
function idleClock() {
    
    clearTimeout( idleClockTimer );
    idleClockTimer = null;

//	var clockDate = new Date();
//	var	clockHour = clockDate.getHours();
//	var clockMinu = clockDate.getMinutes();
//	var clockSec = clockDate.getSeconds();
//	
//	if ( clockHour > 12 ) clockHour -= 12;
//	clockHour = (clockHour*5+(Math.floor(clockMinu/60*5)))%60;
//	if ( clockHour < 10 ) clockHour = "0" + clockHour;
//	if ( clockMinu < 10 ) clockMinu = "0" + clockMinu;
//	
//	/*
//	 * display idle clock
//	 */
//	 
//	document.getElementById("idleDate").innerHTML = dFormat.getNowDate();
//	document.getElementById("idleHour").className = "yaHour yah" + clockHour;
//	document.getElementById("idleMinu").className = "yaMinute yam" + clockMinu;
	
	var angle = 360/60;
	var date = new Date();
	var hour = date.getHours();
	if(hour > 12) {
		hour = hour - 12;
	}	
	var minute = date.getMinutes();
	var second = date.getSeconds();	
	var hourAngle = (360/12)*hour + (360/(12*60))*minute;
	
	try{
		document.getElementById("idleDate").innerHTML = dFormat.getNowDate();
		document.getElementById("y_minute").style.cssText = "-webkit-transform: rotate("+angle*minute+"deg);";
		document.getElementById("y_hour").style.cssText = "-webkit-transform: rotate("+hourAngle+"deg);";	
	}catch(e){
//		alert(e);
	}
	
	idleClockTimer = setTimeout( function() { idleClock(); }, ( 60 - second ) * 1000 );
	
}





/**
 * idle init
 * 
 */
function idleLoad() {    
	clearInterval(inTurn);
    
    backPoint = "idle"; //복귀 포인트
	
	
    var saveXml = getPreferenceForKey("marketList"); //저장된 market list
    var itemList = getTextToXmlDOM(saveXml); //dom 생성
    var item = itemList.getElementsByTagName("item");
    
    
	if( !procXmlNode.isNull( saveXml ) ){ //market list 가 존재한다면
	    
	        
    	var html,name,price,change,changepercent,className,symbol,labelPrecision;
    	var changeImg = "";
    	var persentClassName = "";
    	var changeClassName = "";
    	var lastUpdated = "";
    	
    	
    	idleStockObjList = new Array();	//idle stock array
    	
    	for( var i=0; i<item.length; i++ ) {
    		
    		
    		symbol = getXmlData(item[i],"symbol"); //종목 key
    		lastUpdated = getXmlData(item[i],"updatetime"); //update time
    		name = unescape( getXmlData(item[i],"name") ); //종목명
    		price = getXmlData(item[i],"price"); //종목가
    		change = getXmlData(item[i],"change"); //변동값
    		changepercent = getXmlData(item[i],"changepercent"); //변동값(%)
    		changeImg = "";
    	    persentClassName = "";
        	changeClassName = "";
    		
    			
    		if(change > 0){ //주식이 올랐을 경우
    		
    			className = "bgUp01";
    			persentClassName = "txtUpPersent";
    			changeClassName = "txtUp";
    			changeImg = "<img src=\"images/common/ic_yaUp.png\"/>";
    			changepercent = changepercent + "%";
    		    
    		}else if(change < 0){ //주식이 떨어졌을 경우
    		
    			className = "bgDown01";
    			persentClassName = "txtDownPersent";
    			changeClassName = "txtDown";
    			changeImg = "<img src=\"images/common/ic_yaDown.png\"/>";
    			changepercent = changepercent + "%";
    			
    		}else{ //변동이 없다면
    		    
    		    className = "";
    		    persentClassName = "txtNonePersent";
    		    changeClassName = "txtNone";
    		    changeImg = "";
    		    changepercent = "0.00%";
    		        			
    		}
    		
    		
    		var infoHtml = {updateTime:'', logo:''};
    		
    		//종목 정보 html
    		/* todo confirm
    		if ( change != 0 ) { //주식변동이 있을 경우
				infoHtml.updateTime = lastUpdated.split(' ')[0] + '<p>' + lastUpdated.split(' ')[1] + ' ' + lastUpdated.split(' ')[2] + '</p>';
				infoHtml.logo    =  '<div class="idle_logo" onclick="openURL( WidgetConfig.APIs.home );"></div><div class="idle_delay" onclick="openURL( WidgetConfig.APIs.delayedquotes );"></div>';
    		    
    		} else { //주식변동이 없을 경우
				infoHtml.logo    =  '<div class="idle_logo2" onclick="openURL( WidgetConfig.APIs.home );"></div>';
    		}
    		*/
    		//infoHtml.updateTime = lastUpdated.split(' ')[0] + '<p>' + lastUpdated.split(' ')[1] + ' ' + lastUpdated.split(' ')[2] + '</p>';
			infoHtml.logo    =  '<div class="idle_logo" onclick="openURL( WidgetConfig.APIs.home );"></div><div class="idle_delay" onclick="openURL( WidgetConfig.APIs.delayedquotes );"></div>';
    		
    		
    		
    		//표시값 처리
    		//labelPrecision = toPriceFixVal(Number(price));
    		//price = Number(price).toFixed(labelPrecision);
    		price = formatNumber(price,{format:true});
    		
    		//change = Math.abs(change);
    		//labelPrecision = toPriceFixVal(Number(change));
    		
    		/*
    		if ( Number(change) == 0 ) { //주식변동이 없을경우
    		    change = "0.00";
    		} else { //변화값 처리
                change = Number(change).toFixed(labelPrecision);
                change = commify(change);
    		}
    		*/
    		
    		change = formatNumber(change,{format:true,abs:true})
    		
    		
    		//종목명 말줄임 처리
    		if(name.length > 11) name = name.substring(0,10) + "...";
    		
    		//시계 html
    		var clockHtml = "";
            clockHtml += "<span class=\"yaDate\" id=\"idleDate\">&nbsp;</span>";
            clockHtml += "<span class=\"txtMoney\" id=\"idlePrice\">" + price + "</span>";
            clockHtml += "<span class=\"" + changeClassName + "\" id=\"idleChange\">" + changeImg + stockInfoPriter( change, "0.00" ) + "</span>";
            //clockHtml += "<span class=\"" + persentClassName + "\" id=\"idlePersent\">" + changepercent + "</span>"; // v0.05 수정
            //clockHtml += "<div class=\"yaHour\" id=\"idleHour\"></div>";
            //clockHtml += "<div class=\"yaMinute\" id=\"idleMinu\"></div>";
            clockHtml += "<div class=\"yahoo\" id=\"y_minute\"><img src=\"images/common/ya_minute.png\" /></div>";
            clockHtml += "<div class=\"yahoo\" id=\"y_hour\"><img src=\"images/common/ya_hour.png\" /></div>";
            clockHtml += "<div class=\"bgRefrash\" id=\"idleRefresh\" style=\"display: none;\">";
            clockHtml += "    <div id=\"idleRefresh_img\" class=\"icRefrah\"></div>";
            clockHtml += "    <span class=\"yaLoading\">" + GetMessage("Loading...") + "</span>";
            clockHtml += "</div>";
    		
    		
    		//저장될 market obj 에 바인딩
    		var idleObj = new Object;
    		idleObj.idleClassName = "hybClock " + className;
    		idleObj.idleClockHtml = clockHtml;
    		idleObj.idleStockName = name;
    		idleObj.idleInfoHtml = infoHtml;
    		idleObj.idleSymbol = symbol;
    		idleObj.idleUpdateTime = lastUpdated;
    		
    		//idle market list
    		idleStockObjList.push(idleObj);
    	}
    	
	} else {
	    
	    //idle market list
	    idleStockObjList = new Array();
	    	
	}
	
	//rolling history 에 따라 symbol index 설정
	setIdleRollingIndex();
	
	//display idle
	displayIdle();
	
	//auto refresh start
	goUpdate();
	
	//auto scroll init
	goAutoScroll(item);
	
}

/**
 * 주식 순서가 변경되거나 삭제되어도 마지막 노출된 종목의 rolling index 를 찾아 설정
 * 
 */
function setIdleRollingIndex() {
    
    if ( idleStockObjList && idleStockObjList.length > 0 ) {
        
        for ( var i=0; i<idleStockObjList.length; i++ ) {
            
            var item = idleStockObjList[i];
            if ( item.idleSymbol == rollingSymbol ) {
                rollingCounter = i;
                break;
            }
            
            if ( i == idleStockObjList.length-1 ) {
                rollingSymbol = "";
                rollingCounter = 0;
            }
        }
        
    } else {
        rollingSymbol = "";
        rollingCounter = 0;
    }
    
}


/**
 * idle 을 그린다
 * 
 * @param rqDirection 진행방향( prev, next )
 */
function displayIdle( rqDirection ){
    
    
    if ( idleStockObjList && idleStockObjList.length > 1 ) {
        
        document.getElementById( "idlePrevBtn" ).setAttribute( "onmousedown", "pressReverseBtn(this)" );
        document.getElementById( "idlePrevBtn" ).setAttribute( "onclick", "displayIdle('prev')" );
        document.getElementById( "idlePrevBtn" ).setAttribute( "class", "yaArrowPrev" );
        document.getElementById( "idleNextBtn" ).setAttribute( "onmousedown", "pressReverseBtn(this)" );
        document.getElementById( "idleNextBtn" ).setAttribute( "onclick", "displayIdle('next')" );
        document.getElementById( "idleNextBtn" ).setAttribute( "class", "yaArrowNext" );
    } else {
        
        document.getElementById( "idlePrevBtn" ).setAttribute( "onmousedown", "" );
        document.getElementById( "idlePrevBtn" ).setAttribute( "onclick", "" );
        document.getElementById( "idlePrevBtn" ).setAttribute( "class", "yaArrowPrev dim" );
        document.getElementById( "idleNextBtn" ).setAttribute( "onmousedown", "" );
        document.getElementById( "idleNextBtn" ).setAttribute( "onclick", "" );
        document.getElementById( "idleNextBtn" ).setAttribute( "class", "yaArrowNext dim" );
    }
    
    

    if ( idleStockObjList && idleStockObjList.length > 0 ) { // market list 가 있을경우
    
        if ( rqDirection == "next" ) { //next
        
            rollingCounter = ( rollingCounter == idleStockObjList.length - 1 ) ? 0 : rollingCounter + 1;
            
        } else if ( rqDirection == "prev" ) { //prev
        
            rollingCounter = ( rollingCounter == 0 ) ? idleStockObjList.length - 1 : rollingCounter - 1;
            
        } else {
            
            if ( rollingCounter <= 0 || rollingCounter > idleStockObjList.length - 1 ) {
                rollingCounter = 0; //rolling index 초기화
            }
            
        }
        
        
        if ( revIdleStock && revIdleStock != "" ) { //예약된 출력 주식이 있다면 해당 index 로 설정
            for ( var i=0; i<idleStockObjList.length; i++ ) {
                if ( revIdleStock == idleStockObjList[i].idleSymbol ) rollingCounter = i;
            }
            revIdleStock = ""; //예약 비움
        }
        
        
        
        var obj = idleStockObjList[ rollingCounter ]; //출력할 obj 추출
        
        if ( obj ) {
            
            rollingSymbol = obj.idleSymbol; //rolling history 에 남긴다.
            
            
    		var updateCal = new Date( obj.idleUpdateTime );
    		var idleUpdateTime = dFormat.getDateFormat( ( 1900 + updateCal.getYear() ) + "/" + ( updateCal.getMonth() + 1 ) + "/" + updateCal.getDate(), updateCal.getHours() + ":" + updateCal.getMinutes() );
            
            
            //idle refresh 버튼
            document.getElementById("idleRefreshBtn").setAttribute("class","idle_btnRefrsh");
            document.getElementById("idleRefreshBtn").setAttribute("onmousedown","pressReverseBtn(this);");
            document.getElementById("idleRefreshBtn").setAttribute("onclick","getMarketData();");
            
            document.getElementById("idleClock").className = obj.idleClassName;
            document.getElementById("idleClock").setAttribute( "onclick", "goDetail('', '" + obj.idleSymbol + "', '');" );
            document.getElementById("idleClock").innerHTML = obj.idleClockHtml;
            document.getElementById("idleStockNameBtn").setAttribute( "onclick", "mainBack.setInfo({id:'idle'});navi.go('main');" );
            document.getElementById("idleStockName").className = "";
    		document.getElementById("idleStockName").innerHTML = obj.idleStockName;
    		document.getElementById("idleStockNameBtn").style.display = "block";// v0.05 수정
	        document.getElementById("idleSelectStock").style.display = "none";// v0.05 수정
    		document.getElementById("idleInfo").innerHTML = idleUpdateTime;
            document.getElementById("logo").innerHTML = obj.idleInfoHtml.logo;
        } else {
            
            displayIdleNoStock(); //no stock 출력
            
        }
        
    } else {
        displayIdleNoStock(); //no stock 출력
    }
    
    idleClock(); //idle clock 출력
    
    if(!globals.updateFlag && typeof obj != 'undefined' && getPreferenceForKey("SetScroll") == 'off') {
        globals.updateFlag = true;
        getMarketData(obj.idleSymbol);
    } else {
        globals.updateFlag = false;
        hideLayer("idleRefreshBg");
    }        
}





/**
 * idle no stock 상황을 그린다
 * 
 */
function displayIdleNoStock() {
    
    var nodateClockHTML = "";
    nodateClockHTML += "<span class=\"yaDate\" id=\"idleDate\"></span>";
    nodateClockHTML += "<span class=\"txtNodata\" id=\"idleNodata\"></span>";
    //nodateClockHTML += "<div class=\"yaHour\" id=\"idleHour\"></div>";
    //nodateClockHTML += "<div class=\"yaMinute\" id=\"idleMinu\"></div>";
    nodateClockHTML += "<div class=\"yahoo\" id=\"y_minute\"><img src=\"images/common/ya_minute.png\" /></div>";
    nodateClockHTML += "<div class=\"yahoo\" id=\"y_hour\"><img src=\"images/common/ya_hour.png\" /></div>";
    nodateClockHTML += "<div class=\"bgRefrash\" id=\"idleRefresh\" style=\"display: none;\">";
    nodateClockHTML += "    <div id=\"idleRefresh_img\" class=\"icRefrah\"></div>";
    nodateClockHTML += "    <span class=\"yaLoading\">" + GetMessage("Loading...") + "</span>";
    nodateClockHTML += "</div>";
    
    //idle refresh 버튼
    document.getElementById("idleRefreshBtn").setAttribute("class","idle_btnRefrsh dim");
    document.getElementById("idleRefreshBtn").setAttribute("onmousedown","");
    document.getElementById("idleRefreshBtn").setAttribute("onclick","");
    
    
    document.getElementById("idleClock").className = "hybClock bgNodata"; // v0.05 수정
    document.getElementById("idleClock").setAttribute( "onclick", "" );
    document.getElementById("idleClock").innerHTML = nodateClockHTML;
    
    //v0.05 수정
	//document.getElementById("idleStockNameBtn").setAttribute( "onclick", "navi.go('editSearch');" );
	//document.getElementById("idleStockName").className = "";
	//document.getElementById("idleStockName").innerHTML = '<table><tr><td>' + GetMessage("Select stock") + '</td></tr></table>';
	document.getElementById("idleStockNameBtn").style.display = "none";
	document.getElementById("idleSelectStock").style.display = "block";
	document.getElementById("idleInfo").innerHTML = '';
    document.getElementById("logo").innerHTML = '<div class="idle_logo2" onclick="openURL( WidgetConfig.APIs.home );"></div>';
    
    idleClock(); //clock 생성
    
}




/**
 * idle 통신 오류 상황을 그린다
 * network, access, xml 에러시 출력
 * 
 */
function displayIdleError() {
    
    var idleErrorClockHTML = "";
    idleErrorClockHTML += "<span class=\"yaDate\" id=\"idleDate\"></span>";
    idleErrorClockHTML += "<span class=\"txtNodata\" id=\"idleNodata\">" + GetMessage("None") + "</span>"; // v0.05 수정
    //idleErrorClockHTML += "<div class=\"yaHour\" id=\"idleHour\"></div>";
    //idleErrorClockHTML += "<div class=\"yaMinute\" id=\"idleMinu\"></div>";
    idleErrorClockHTML += "<div class=\"yahoo\" id=\"y_minute\"><img src=\"images/common/ya_minute.png\" /></div>";
    idleErrorClockHTML += "<div class=\"yahoo\" id=\"y_hour\"><img src=\"images/common/ya_hour.png\" /></div>";
    idleErrorClockHTML += "<div class=\"bgRefrash\" id=\"idleRefresh\" style=\"display: none;\">";
    idleErrorClockHTML += "    <div id=\"idleRefresh_img\" class=\"icRefrah\"></div>";
    idleErrorClockHTML += "    <span class=\"yaLoading\">" + GetMessage("Loading...") + "</span>";
    nodateClockHTML += "</div>";
    
    document.getElementById("idleClock").className = "hybClock";
    document.getElementById("idleClock").setAttribute( "onclick", "" );
    document.getElementById("idleClock").innerHTML = idleErrorClockHTML;
	document.getElementById("idleStockNameBtn").setAttribute( "onclick", "navi.go('main');" );
	document.getElementById("idleStockName").className = "";
	document.getElementById("idleStockName").innerHTML = '<table><tr><td>' + GetMessage("None") + '</td></tr></table>'; // v0.05 수정
	document.getElementById("idleStockNameBtn").style.display = "block";
	document.getElementById("idleSelectStock").style.display = "none";
	document.getElementById("logo").innerHTML = '<div class="idle_logo2" onclick="openURL( WidgetConfig.APIs.home );"></div>';
    
    idleClock(); //clock 생성
    
}



var revIdleStock = "";

/**
 * 받은 심볼값에 해당하는 idle 화면으로 이동한다. 
 * 
 * @param rqSymbol 심볼
 */
function goIdleByStock( rqSymbol ) {
    if ( rqSymbol && rqSymbol != "" ) {
        revIdleStock = rqSymbol;
    }
    navi.go("idle");
}



/**
 * navi 모듈로 back 실행시 복귀 장소 체크
 * 
 */
function goBackByPoint( orgPosition ) {
    
    if ( backPoint == "idle" ) {
        navi.go('idle');
    } else {
        navi.go( orgPosition );
    }
    
}



/**
 * idle auto scrolling mode change
 * 
 */
function goAutoScroll(item){
 
    clearInterval(inTurn);
    
    var rollingItem;
    
    if ( item ) {
        rollingItem = item;
    } else {
        var saveXml = getPreferenceForKey("marketList"); //저장된 market list
        var itemList = getTextToXmlDOM(saveXml); //dom 생성
        rollingItem = itemList.getElementsByTagName("item");
    }

    if(g_scUpdateCheckd == 'on'){
        turnSetting();
        if ( rollingItem.length > 1 ) inTurn = setInterval( function() { displayIdle('next'); } , 3000);
    }else{
        noTurnSetting(rollingItem);
    }
}



/**
 * idle setting (auto scroll on)
 * 
 */
function turnSetting(){

    var idle_pre = document.getElementById("idlePrevBtn");
    var idle_nxt = document.getElementById("idleNextBtn");
    idle_pre.style.display = "none";
    idle_nxt.style.display = "none";
}



/**
 * idle setting (auto scroll off)
 * 
 */
function noTurnSetting(item) {
    
    var idle_pre = document.getElementById("idlePrevBtn");
    var idle_nxt = document.getElementById("idleNextBtn");
    
    idle_pre.style.display = "block";
    idle_nxt.style.display = "block";
}







/**
 * main > add 버튼 클릭시 등록된 주식 갯수에 따라 경고팝업 출력
 * 
 */
function goAddStock() {
    
	var saveXml = getPreferenceForKey("marketList"); //저장된 market list
	var itemList = getTextToXmlDOM(saveXml);
	item = itemList.getElementsByTagName("item");
	
	if ( item && item.length >= 20 ) { //주식 20 개까지 등록
	    
	    showMessagePopup( GetMessage("The maximum 20 stocks saved.") );
	    
	} else {
	    editSearchLoad(); 
	    navi.go('editSearch');
	}	
}



/**
 * edit > search init
 * 
 */
function editSearchLoad() {
    
    document.getElementById("editSearchText").value = "";
	
	var historyText = getPreferenceForKey("marketHistoryList"); //search history
	var historyList = getTextToXmlDOM(historyText);
	historyList = historyList.getElementsByTagName("item");
	
	var arrHtml = new Array();
	
	/*
	 * 2010.02.08 이종소
	 * 기획서에 History 관련 내용이 없으므로 관련 로직 제거
	var symbol,name,exchange;

	for ( var i=0; i<historyList.length; i++ ) {
		
		symbol = getXmlData(historyList[i],"symbol"); //stock key
		name = unescape( getXmlData(historyList[i],"name") ); //stock name
		exchange = getXmlData(historyList[i],"exchange"); //exchange
		
		var htmlValues = {
		    "symbol":symbol,
		    "name":name,
		    "exchange":exchange
		};
		
		arrHtml.push( htmlValues );
		
	}
	*/
	
	displayEditSearch( arrHtml, true ); //display edit search page
    
}




/**
 * edit > search 페이지를 그린다
 * 
 * @param arrHtml 주식종목리스트
 * @param rqFirstExec 초기 진입 여부
 * 
 */
function displayEditSearch( arrHtml, rqFirstExec ){
    
    //document.getElementById("editSearchText").value = "";

	var listObj = document.getElementById("editSearchResult");
	var html = "";
	
	
	try {
	
    	if ( arrHtml && arrHtml.length > 0 ) {
    	    
            var symbol,name,exchange;
        	
            html += "<div class=\"searcViewList\">";
            html += "	<ul>";
        	
        	for ( var i=0; i<arrHtml.length; i++ ) {
        
        		symbol = arrHtml[i].symbol;
        		name = arrHtml[i].name;
        		exchange = arrHtml[i].exchange;
        		
        		
        		html += "		<li onmouseup='pressReverseBtn(this);' onclick=\"selectSymbol('"+symbol+"','"+name.replace(/\'/g,'\\\'')+"','"+exchange+"');\">"; // v0.05 수정
        		html += "			<dl>";
        		html += "				<dt>" + symbol + "-" + name + "</dt>";
        		if ( exchange != "" ) {
        		  html += "               <dd>(" + exchange + ")</dd>";    
        		}
        		html += "			</dl>";
        		html += "		</li>";
        
        	}
        	
            html += "	</ul>";
            html += "</div>";
    	    
    	} else {
    	    
    	    if ( rqFirstExec ) {
    	        
    	        html += "<div class=\"noDataSel\">" + GetMessage("Enter data") + "</div>";
    	        
    	    } else {
    	        
    	        html += "<div class=\"noDataSel\">" + GetMessage("No search results") + "</div>";
    	    }
    	    
    	}
    	
    	listObj.scrollTop = 0;
	
	} catch(e) {
		
		html += "<div class=\"noDataSel\">" + GetMessage("No search results") + "</div>";
		
	}
	
	
	listObj.innerHTML = html;
	
}




/**
 * 검색 결과 목록에서 선택된 종목을 저장하고 해당 주식 값을 요청한다
 * 
 * @param symbol 종목키
 * @param name 종목명
 * @param exchange exchange
 */
function selectSymbol( symbol, name, exchange ) {
    
    if ( globals.isRunning ) {
        return;
    }
    globals.isRunning = true;
    globals.runningMethod = selectSymbol;
	
	if ( !symbol || procXmlNode.isNull(symbol) ) { //전달 받은 심볼이 없다면
	    if ( !reqSymbol || procXmlNode.isNull(reqSymbol) ) { //전역변수에 저장된 심볼이 있는지
	        globals.isRunning = false;
	        return;
	    } else {   
	        symbol = reqSymbol; //치환
	    }
	}

	reqSymbol = symbol;
	
	
	var saveXml = getPreferenceForKey("marketList"); //저장된 market list

	var itemList = getTextToXmlDOM(saveXml);
	item = itemList.getElementsByTagName("item");

	var saveMarketSymbol;

	for ( var i=0; i<item.length; i++ ) {
		
		saveMarketSymbol = getXmlData(item[i],"symbol");

		if( saveMarketSymbol == symbol ){ //이미 저장된 종목이라면 경고 메세지
		    showMessagePopup( GetMessage("Already registered") );
		    globals.isRunning = false;
			return;			
		}
	}
	
	if ( item.length >= 20 ) {   
	    showMessagePopup( GetMessage("The maximum 20 stocks saved.") );
	    globals.isRunning = false;
	    return;
	}
	
	var baseUrl = baseParam["common"] + "<query id='0' timestamp='"+ Math.floor( (new Date()).getTime() / 1000 ) + "' type='getquotes'><list>";
	var paramSymbol = "<symbol>" + symbol + "</symbol>";
	var endUrl = "</list></query></request>";
	var param = baseUrl + paramSymbol + endUrl;
	
	globals.isRunning = false;
	saveHistory( symbol, name, exchange, getCurrent() ); //검색 결과 이력에 등록
	
	getXMLHTTPRequestPost(url, callbackStockData, param); //종목 정보 요청
	
}


var tempSearchMarketData = "";


/**
 * 종목 정보 요청 callback
 * 
 */
function callbackStockData( result ) {
    
    if ( globals.isRunning ) {
        return;
    }
    globals.isRunning = true;
    
	try {
		var headerXml = "<itemlist>";
		var footerXml = "</itemlist>";
		var xmlValue = "";
		var arrSymbol = new Array();
		
		var item = result.xmldom.getElementsByTagName("quote");
		var symbol,name,exchange,status,timestamp,price,change,changepercent,open,high,low;
		var volume,marketcap,peratio,dividendyield,link;

		for ( var i=0; i<item.length; i++ ) {
			
			symbol = getXmlData(item[i],"symbol");	
			name = getXmlData(item[i],"name");
			exchange = getXmlData(item[i],"exchange");
			status = getXmlData(item[i],"status");
			timestamp = getXmlData(item[i],"timestamp");
			price = stockInfoPriter( getXmlData(item[i],"price"), "-" );
			change = stockInfoPriter( getXmlData(item[i],"change"), "-" );
			changepercent = stockInfoPriter( getXmlData(item[i],"changepercent"), "-" );
			open = getXmlData(item[i],"open");
			high = stockInfoPriter( getXmlData(item[i],"high"), "-" );
			low = stockInfoPriter( getXmlData(item[i],"low"), "-" );
			volume = stockInfoPriter( getXmlData(item[i],"volume"), "-" );
			marketcap = getXmlData(item[i],"marketcap");
			peratio = getXmlData(item[i],"peratio");
			dividendyield = getXmlData(item[i],"dividendyield");
			link = getXmlData(item[i],"link");
			
			arrSymbol.push(symbol);
			
			xmlValue += "<item>";
			xmlValue += "<name>"+escape(name)+"</name>";
			xmlValue += "<symbol>"+symbol+"</symbol>";
			xmlValue += "<exchange>"+getFullName(exchange)+"</exchange>";
			xmlValue += "<status>"+status+"</status>";
			xmlValue += "<timestamp>"+timestamp+"</timestamp>";
			xmlValue += "<price>"+price+"</price>";
			xmlValue += "<change>"+change+"</change>";
			xmlValue += "<changepercent>"+changepercent+"</changepercent>";
			xmlValue += "<open>"+open+"</open>";
			xmlValue += "<high>"+high+"</high>";
			xmlValue += "<low>"+low+"</low>";
			xmlValue += "<volume>"+volume+"</volume>";
			xmlValue += "<marketcap>"+marketcap+"</marketcap>";
			xmlValue += "<peratio>"+peratio+"</peratio>";
			xmlValue += "<dividendyield>"+dividendyield+"</dividendyield>";
			xmlValue += "<link>"+link+"</link>";
			xmlValue += "<updatetime>"+(new Date()).toUTCString()+"</updatetime>";
			xmlValue += "</item>";
		}
		
		tempSearchMarketData = "";
		
		if ( backPoint == "search" ) {
		    globals.isRunning = false;
		    tempSearchMarketData = xmlValue;
		    refreshDetail( symbol );
		    return;
		}

		var saveXml = getPreferenceForKey("marketList");
		var runningPage = getCurrent();


		if ( updateFlag && runningPage != "detail" ) { //전체 업데이트
		
			//결과 저장
			saveXml = headerXml + xmlValue + footerXml;
			saveMarketListWithDupCheck(saveXml);
			//setPreferenceForKey( saveXml, "marketList" );
			
			//챠트 데이터 삭제
			//v0.4 modify
			/*
			for ( var i=0; i<arrSymbol.length; i++ ) {				
				setPreferenceForKey("","chart"+arrSymbol[i]);
			}
			*/ 
			

			//호출 화면별 처리
			globals.isRunning = false;
			
			if(runningPage == "idle"){
				idleLoad();
			}else if(runningPage == "main"){
				mainLoad();				
			}else if(runningPage == "detail"){
				refreshDetail(symbol);				
			}
			
			updateFlag = false;
			hideRefresh();
			return;
		}
		
		
		
		if( ChartData.update && runningPage == "detail" ){ //개별 업데이트( Detail )
			var xmlDom = getTextToXmlDOM(saveXml);
			var itemList = xmlDom.getElementsByTagName("item");
			var newNode = getTextToXmlDOM(xmlValue);
			var newXmlValue = "";
			var oldSymbol = "";
			
			//기존에 저장된 데이터를 순회하며 같은 종목이라면 새로 받은 값을 저장
			for ( var i=0; i<itemList.length; i++ ) {
				
				oldSymbol = getXmlData(itemList[i],"symbol");
				
				if ( oldSymbol == symbol ) {
					newXmlValue += xmlValue;
				} else {
					newXmlValue += DomTools.getXmlText(itemList[i]);
				}
			}
			
			if ( itemList.length > 0 ) {
				saveXml = headerXml + newXmlValue + footerXml;
			} else {
				saveXml = headerXml + xmlValue + footerXml;
			}
			
			//새로 만든 목록을 저장
			saveMarketListWithDupCheck(saveXml);
			//setPreferenceForKey(saveXml, "marketList");
			
			//해당 챠트 데이터 비움
			//v0.4 modify
			/*
			setPreferenceForKey("","chart"+symbol);
			*/
			
			ChartData.update = false;
			globals.isRunning = false;
			refreshDetail( symbol ); //Detail 갱신
			return;
		}

        //기존에 저장된 데이터가 없다면 새로 만들고 있다면 끝에 새 내용을 붙인다
		if ( !saveXml || procXmlNode.isNull(saveXml) ) {
			saveXml = headerXml + xmlValue + footerXml;			
		}else{
		    
			var xmlDom = getTextToXmlDOM(saveXml);
			var itemList = xmlDom.getElementsByTagName("item");
			var newNode = getTextToXmlDOM(xmlValue);
			var newXmlValue = "";
			var oldSymbol = "";
			var dupStockFlag = false;
			
			//기존에 저장된 데이터중에 추가하려는 노드가 있는지 체크
			for ( var i=0; i<itemList.length; i++ ) {
			    
				oldSymbol = getXmlData(itemList[i],"symbol");
				
				if ( oldSymbol == symbol ) {
				    dupStockFlag = true;
					newXmlValue += xmlValue;
					break;
				} else {
					newXmlValue += DomTools.getXmlText(itemList[i]);
				}
			    
			}
			
			//중복되는 데이터가 없다면 추가
			if ( !dupStockFlag ) {
    			saveXml = headerXml + newXmlValue.replace( footerXml, "" ) + xmlValue + footerXml;
			} else {
			    saveXml = headerXml + newXmlValue + footerXml;
			}
			
		}
		
		
		//market list 저장
		saveMarketListWithDupCheck(saveXml);
		//setPreferenceForKey(saveXml, "marketList");
		
		globals.isRunning = false;
		
		//main > search tab 의 경우 detail 로 이동
		if ( runningPage == "search" ) {
		    
			ChartData.range = "1d";
			refreshDetail(symbol);
			document.getElementById("btnDetailBack").setAttribute("onclick","navi.go('search');");
			return;
			
		}else{
			
			//복귀지점 체크후 페이지 이동
			goBackByPoint( "main" );
			
		}
		
	} catch(e) {
		
		hideRefresh();
	}
	
	hideRefresh();
    
}





/**
 * search stock
 * 
 */
function searchStock(){

	var searchText = ( getCurrent() == "editSearch" ) ? document.getElementById("editSearchText").value : document.getElementById("searchMarketText").value;
	
	if( procXmlNode.isNull(searchText) || searchText == GetMessage("Enter data") ){ //검색어 유효성 체크
	    showMessagePopup( GetMessage("noInputText") );
		return;
	}

    //요청 XML 생성
	var baseUrl = baseParam["common"] + "<query id='0' timestamp='"+ Math.floor( (new Date()).getTime() / 1000 ) + "' type='getsymbol'>";;
	var phrase = "<phrase><![CDATA["+searchText+"]]></phrase>"; // 검색어 CDATA 처리하여 전달
	var endUrl = "<count></count><offset>0</offset></query></request>";
	var param = baseUrl + phrase + endUrl;

	globals.runningMethod = searchStock;
	
	getXMLHTTPRequestPost(url, callbackSearchStock, param); //stock 검색
}




/**
 * search stock callback
 * 
 */
function callbackSearchStock( result ){
		
	var itemList = result.xmldom.getElementsByTagName("quote"); //request result
	
	var stockList = new Array();
	var html = "";
	if ( itemList.length > 0 ) {
	    
		var symbol,name,exchange;
		
		for ( var i=0; i<itemList.length; i++ ) {

			symbol = getXmlData(itemList[i],"symbol"); //stock key
			name = getXmlData(itemList[i],"name"); //stock name
			exchange = getXmlData(itemList[i],"exchange"); //exchange
			
    		var htmlValues = { //출력용 stock
    		    "symbol":symbol,
    		    "name":name,
    		    "exchange":exchange
    		};
    		
    		stockList.push( htmlValues ); //출력용 stock list 
		}
	}
	
	//호출 화면에 따라 출력 함수 분기
	if ( getCurrent() == "editSearch" ) {
	    displayEditSearch( stockList ); //editSearch
	} else {
	    displaySearch( stockList ); //search
	}
	
	if ( document.getElementById("refresh").style.display != "none" ) hideRefresh();
	
}



/**
 * 종목 검색 이력 저장
 * 
 */
function saveHistory(symbol,name,exchange,page){
    
    if ( globals.isRunning ) {
        return;
    }
    globals.isRunning = true;
	
	var historyText = getPreferenceForKey("marketHistoryList"); //검색 이력
	var historyList = getTextToXmlDOM(historyText);
	historyList = historyList.getElementsByTagName("item");
	
	var headerXml = "<itemList>";
	var footerXml = "</itemList>";
	var saveSymbol;

	for ( var i=0; i<historyList.length; i++ ) { //저장된 목록을 순회하며 중복된 값이 있는지 조회
		saveSymbol = getXmlData(historyList[i],"symbol");
		if ( saveSymbol == symbol ) {
		    globals.isRunning = false;
		    return;
		}		
	}
	
	//저장 데이터 생성
	var xmlValue = "<item><symbol>"+symbol+"</symbol>";
    xmlValue += "<name><![CDATA["+name+"]]></name>";
    xmlValue += "<exchange>"+exchange+"</exchange></item>";

	if ( procXmlNode.isNull(historyText) ) {
		historyText = headerXml + xmlValue + footerXml;			
	}else{
		historyText = historyText.replace(headerXml,"");
		historyText = historyText.replace(footerXml,"");
		historyText = headerXml + xmlValue + historyText + footerXml;
	}
	
	setPreferenceForKey(historyText, "marketHistoryList"); //검색 이력 저장
	
	globals.isRunning = false;
}




/**
 * search init
 * 
 */
function searchLoad() {
    
    backPoint = "search";
    
    var historyText = getPreferenceForKey("marketHistoryList"); //search history
    
	var historyList = getTextToXmlDOM(historyText);
	historyList = historyList.getElementsByTagName("item");
	
	var arrHtml = new Array();
	
	/*
	 * 2010.02.09 이종소
	 * 기획서에 History 관련 내용이 없으므로 관련 로직 제거
	var symbol,name,exchange;

	for ( var i=0; i<historyList.length; i++ ) {
		
		symbol = getXmlData(historyList[i],"symbol"); //stock key
		name = unescape( getXmlData(historyList[i],"name") ); //stock name
		exchange = getXmlData(historyList[i],"exchange"); //exchange
		
		var htmlValues = {
		    "symbol":symbol,
		    "name":name,
		    "exchange":exchange
		};
		
		arrHtml.push( htmlValues );
		
	}
	*/
	
	displaySearch( arrHtml, true ); //display edit search page
    
}


/**
 * search display
 * 
 */
function displaySearch( arrHtml, rqFirstExec ) {
    
    document.getElementById("searchMarketText").value = "";
    
	var listObj = document.getElementById("searchResult");
	var html = "";
	
	
	try {
	
    	if ( arrHtml && arrHtml.length > 0 ) {
    	    
            var symbol,name,exchange;
        	
            html += "	<ul>";
        	
        	for ( var i=0; i<arrHtml.length; i++ ) {
        
        		symbol = arrHtml[i].symbol;
        		name = arrHtml[i].name;
        		exchange = arrHtml[i].exchange;
        		
        		
        		html += "	<li onmouseup='pressReverseBtn(this);' onclick=\"goDetail(null, '"+symbol+"');\">";
        		html += "		<dl>";
        		html += "			<dt>" + symbol + "-" + name + "</dt>";
        		if ( exchange != "" ) {
        		  html += "           <dd>(" + exchange + ")</dd>";    
        		}
        		html += "		</dl>";
        		html += "	</li>";
        
        	}
        	
            html += "</ul>";
    	    
    	} else {
    	    
    	    if ( rqFirstExec ) {
    	        
    	        html += "<div class=\"noDataSel\">" + GetMessage("Enter data") + "</div>";
    	        
    	    } else {
    	        
    	        html += "<div class=\"noDataSel\">" + GetMessage("No search results") + "</div>";
    	        
    	    }
    	    
    	}
    	
    	listObj.scrollTop = 0;
	
	} catch(e) {
		
		html += "<div class=\"noDataSel\">" + GetMessage("No search results") + "</div>";
		
	}
	
	
	listObj.innerHTML = html;
    
}







/**
 * main init
 * 
 */
function mainLoad(){
    
    toggleMainContextMenu("off"); //main contextmenu off
    
    backPoint = "main"; //복귀 포인트   

	clearInterval(inTurn);
	inTurn = null;
	
	var listObj = document.getElementById("marketList");
	var saveXml = getPreferenceForKey("marketList"); //저장된 market list
	
	var itemList = getTextToXmlDOM(saveXml);
	itemList = itemList.getElementsByTagName("item");
	
	var symbol,name,price,exchange,change,changepercent,updatetime;
	var labelPrecision;
	var className = "";
	var imageName = "";
	var arrHtml = new Array();
	var htmlValues = null;
	
	for ( var i=0; i<itemList.length; i++ ) {
		
		symbol = getXmlData(itemList[i],"symbol");
		name = unescape( getXmlData(itemList[i],"name") );
		exchange = getXmlData(itemList[i],"exchange");
		price = getXmlData(itemList[i],"price");
		change = getXmlData(itemList[i],"change");
		changepercent = getXmlData(itemList[i],"changepercent");
		updatetime = getXmlData(itemList[i],"updatetime");

        //변동값에 따른 출력 스타일
		if(change < 0){
			className = "down";
			imageName = "images/common/ic_arrowList_down.png";
		}else if(change > 0){
			className = "up";
			imageName = "images/common/ic_arrowList_up.png";		
		}else{
			className = "";			
			imageName = "";
		}
		
		//labelPrecision = toPriceFixVal(Number(price));
		//price = Number(price).toFixed(labelPrecision);
		price = formatNumber(price);
		//change = Math.abs(change);
		//labelPrecision = toPriceFixVal(Number(change));
		//change = Number(change).toFixed(labelPrecision);
		change = formatNumber(change,{abs:true});
		
		changepercent = formatNumber(changepercent);
		
		//main 출력용 stock obj
		htmlValues = null;
		htmlValues = {
		    "symbol":symbol,
		    "name":name,
		    "exchange":exchange,
		    "price": stockInfoPriter( price, "-" ),
		    "change": stockInfoPriter( change, "-" ),
		    "changepercent": stockInfoPriter( changepercent, "-" ) + "%",
		    "className":className,
		    "imageName":imageName,
		    "updatetime":updatetime
		};
		arrHtml.push(htmlValues);
	}
	
	//v0.4 modify 위치이동
	if ( itemList.length > 0 ) {
        displayMain( arrHtml ); //main market list 출력
    } else {
        displayMain( new Array() );
    }
    
	if(!globals.updateFlag && backPoint != 'search' && itemList.length > 0 ) {
	    globals.updateFlag = true;
	    getMarketData();
	} else {
	    globals.updateFlag = false;
	    hideLayer("idleRefreshBg");
	}
}




/**
 * main 주식 목록 출력
 * 
 */
function displayMain( arrHtml ) {

	var listObj = document.getElementById("marketList");
	var ctxMenuObj = document.getElementById("mainContextMenu");
	var refreshBtn = document.getElementById("mainRefreshBtn");
	var html = ""
	var name = "";
	
	var tempLastUpdateTime = "";
	document.getElementById( "updateTimeTxt" ).innerHTML = tempLastUpdateTime;
	
	//var selectScreen = ( navi.naviStack[navi.naviStack.length-2] == "idle" ) ? "idle" : "detail";
	if ( arrHtml.length > 0 ) {
	    
	    html += "<ul>";
	    
    	for ( var i=0; i<arrHtml.length; i++ ) {
    	    
    	    if ( i == 0 ) tempLastUpdateTime = new Date( arrHtml[i].updatetime );
    	    if ( tempLastUpdateTime < new Date( arrHtml[i].updatetime ) ) tempLastUpdateTime = new Date( arrHtml[i].updatetime );
    	    
    	    
    	    //주식명 길이에 따라 말줄임 처리
    		if ( getByteLength(arrHtml[i].name) > 16 ) {
    			name = arrHtml[i].name.substr(0,14) + "...";
    		}else{
    			name = arrHtml[i].name;
    		}
    		
    		if ( /*selectScreen*/ mainBack.backInfo.id == "idle" ) {
                html += "    <li class=\"" + arrHtml[i].className+ "\" onclick=\"goIdleByStock('" + arrHtml[i].symbol + "')\">";
    		} else {
    		    html += "    <li class=\"" + arrHtml[i].className+ "\" onclick=\"goDetail(this,'" + arrHtml[i].symbol + "','mainListId" + i + "')\">";
    		}
            
            html += "       <dl>";
            html += "         <dt><span>" + name + "</span><br/>" + commify(arrHtml[i].price) + "</dt>";
            
    		if ( arrHtml[i].change > 0 ) {
    			//if(arrHtml[i].change > 99999){
    			//	arrHtml[i].change = getVolumeCharacterFlag(arrHtml[i].change);
    			//}
    			html += "         <dd><span><img src=\"" + arrHtml[i].imageName + "\" id='mainListId"+[i]+"' />" + commify(arrHtml[i].change) + "</span><br/>" + arrHtml[i].changepercent + "</dd>";
    		} else {
    		    html += "         <dd><span>" + commify(arrHtml[i].change) + "</span><br/>" + arrHtml[i].changepercent + "</dd>";
    		}
    
            html += "       </dl>";
            html += "    </li>";
            
    	}
    	
    	html += "</ul>";
	    
	}
	
	if ( tempLastUpdateTime && tempLastUpdateTime != "" ) {
	    var updateTimeHTML = "<img src=\"images/common/ic_i_date.png\" />";
	    updateTimeHTML += dFormat.getDateFormat( ( 1900 + tempLastUpdateTime.getYear() ) + "/" + ( tempLastUpdateTime.getMonth() + 1 ) + "/" + tempLastUpdateTime.getDate(), tempLastUpdateTime.getHours() + ":" + tempLastUpdateTime.getMinutes() );
	    document.getElementById( "updateTimeTxt" ).innerHTML = updateTimeHTML;
	    
	}
	
	//main context menu
	var ctxtMenuHtml = "";
	if ( arrHtml.length > 0 ) {
        ctxtMenuHtml += "<ul>";
        ctxtMenuHtml += "	<li class=\"\" onmousedown=\"pressReverseBtn(this);\" onclick=\"navi.go('deleteStock');\">" + GetMessage("Delete") + "</li>";
        ctxtMenuHtml += "	<li class=\"\" onmousedown=\"pressReverseBtn(this);\" onclick=\"navi.go('changeOrders');\">" + GetMessage("Change orders") + "</li>";
        ctxtMenuHtml += "	<li class=\"\" onmousedown=\"pressReverseBtn(this);\" onclick=\"navi.go('setting');\">" + GetMessage("Settings") + "</li>";
        ctxtMenuHtml += "</ul>";
	} else {
        ctxtMenuHtml += "<ul>";
        ctxtMenuHtml += "	<li class=\"dim\" onclick=\"toggleMainContextMenu('off');\">" + GetMessage("Delete") + "</li>"; // v0.05 수정
        ctxtMenuHtml += "	<li class=\"dim\" onclick=\"toggleMainContextMenu('off');\">" + GetMessage("Change orders") + "</li>"; // v0.05 수정
        ctxtMenuHtml += "	<li class=\"\" onmousedown=\"pressReverseBtn(this);\" onclick=\"navi.go('setting');\">" + GetMessage("Settings") + "</li>";
        ctxtMenuHtml += "</ul>";
	}
	
	if ( arrHtml.length > 0 ) {
	    
    	listObj.innerHTML = html;
    	ctxMenuObj.innerHTML = ctxtMenuHtml;
    	refreshBtn.className = "btn1";
	    
	} else {

    	listObj.innerHTML = "<ul class=\"noDataSel\">" + GetMessage("No stock selected.") + "</ul>";
    	ctxMenuObj.innerHTML = ctxtMenuHtml;
    	refreshBtn.className = "btn1 dim";
	    
	}
}




/**
 * main > context menu toggle
 * 
 */
function toggleMainContextMenu( switchStr ) {
    
    var menuBtnObj = document.getElementById("mainContextMenuBtn");
    var menuObj = document.getElementById("mainContextMenu");
    var blindObj = document.getElementById("mainContextMenuBlind");
    var changeOrderObj = menuObj.getElementsByTagName("LI")[1];
    
    // 저장된게 하나일경우 change order disable.
    var saveXml = getPreferenceForKey("marketList"); //저장된 market list
	var itemList = getTextToXmlDOM(saveXml);
	itemList = itemList.getElementsByTagName("item");
	if(itemList.length > 1) {
	    changeOrderObj.className = "";
	    changeOrderObj.setAttribute("onmousedown", "pressReverseBtn(this)");
	    changeOrderObj.setAttribute("onclick", "navi.go('changeOrders')");
	} else {
	    changeOrderObj.className = "dim";
	    changeOrderObj.setAttribute("onmousedown", "");
	    changeOrderObj.setAttribute("onclick", "toggleMainContextMenu('off');"); // v0.05 수정
	}
    
    if ( switchStr ) {
        
        if ( switchStr == "on" ) {
            
            menuBtnObj.className = "btn3 on";
            menuObj.style.display = "block";
            blindObj.style.display = "block";
            
        } else {
            
            menuBtnObj.className = "btn3";
            menuObj.style.display = "none";
            blindObj.style.display = "none";
            
        }
        
    } else {
        
        if ( menuObj.style.display == "none" ) {
            menuBtnObj.className = "btn3 on";
            menuObj.style.display = "block";
            blindObj.style.display = "block";
            
            
        } else {
            
            menuBtnObj.className = "btn3";
            menuObj.style.display = "none";
            blindObj.style.display = "none";
            
        }
        
    }
        
}






/**
 * main > detail load
 * 
 */
function goDetail( obj, symbol, img ) {
    
    clearInterval(inTurn); //idle auto scrolling off
    
    document.getElementById("detailStockLoastUpdateTimeText").innerHTML = "";

	ChartData.range = "1d"; //진입시 마다 1d 로 설정..
	Chart.clearChart();
	
	if ( backPoint == "search" ) {
	    refreshDetialBySearch( symbol );
	} else {
	    navi.go("detail");
	    ChartData.update = true;
	    refreshDetail( symbol, true );
	    refreshDetialBySearch( symbol ); //detail load
	}
	
	rollingSymbol = symbol;//idle symbol에 적용
}


function refreshDetialBySearch( rqSymbol ) {
    
	var baseUrl = baseParam["common"] + "<query id='0' timestamp='"+ Math.floor( (new Date()).getTime() / 1000 ) + "' type='getquotes'><list>";
	var paramSymbol = "<symbol>" + rqSymbol + "</symbol>";
	var endUrl = "</list></query></request>";
	var param = baseUrl + paramSymbol + endUrl;

	globals.runningMethod = refreshDetialBySearch;
	getXMLHTTPRequestPost(url, callbackStockData, param); //종목 정보 요청
    
}


var detailStockSymbolArray = new Array(); //detail 롤링용 symbol
var detailStockItem; //현재 선택된 detail 의 주식 Obj

/**
 * main > detail refresh
 * 
 */
function refreshDetail( symbol, skipChart ) {
    
    detailStockSymbolArray = new Array();

	ChartData.symbol = symbol; //심볼 설정

	if ( getCurrent() != "detail" ) {
		navi.go("detail"); //호출페이지가 detail 이 아니라면 navi 모듈로 detail 래이어 활성화
	}
	
	var saveXml = ( backPoint == "search" ) ? tempSearchMarketData : getPreferenceForKey("marketList"); //저장된 market 목록
	var itemList = getTextToXmlDOM(saveXml);
	item = itemList.getElementsByTagName("item");
	
	var saveSymbol;
	var selectItem;
	var labelPrecision;
	var html = "";
	var imgName = "";
	var className = "";
	var htmlValues = null;
	
	//저장된 market 목록 순회하며 선택된 심볼의 주식정보 추출
	for ( var i=0; i<item.length; i++ ) {
		saveSymbol = getXmlData(item[i],"symbol");
		
		detailStockSymbolArray.push( saveSymbol );
		
		if(saveSymbol == symbol){
			selectItem = item[i];
		}
	}
	
	
	//주식 정보 추출
	var link = getXmlData(selectItem,"link");
	var name = unescape( getXmlData(selectItem,"name") );
	var price = getXmlData(selectItem,"price");
	var change = getXmlData(selectItem,"change");
	var changepercent = getXmlData(selectItem,"changepercent");
	var updatetime = getXmlData(selectItem,"updatetime");
	var exchange = getXmlData(selectItem,"exchange");
	
	//변동별 출력 스타일
	if(change > 0){
		className = "ebotm up";
		imgName = "images/common/ic_arrowUp.png";
	}else if(change < 0){
		className = "ebotm down";
		imgName = "images/common/ic_arrowDown.png";
	}else{
		className = "ebotm";
		imgName = "";
	}
	
	
	//labelPrecision = toPriceFixVal(Number(price));
	//price = Number(price).toFixed(labelPrecision);
	price = formatNumber(price);
	
	//change = Math.abs(change);
	//labelPrecision = toPriceFixVal(Number(change));
	//change = Number(change).toFixed(labelPrecision);
	change = formatNumber(change,{abs:true});
	
	
	var high = getXmlData(selectItem,"high");
	var low = getXmlData(selectItem,"low");
	var volume = getXmlData(selectItem,"volume");
	var timestamp = getXmlData(selectItem,"timestamp");
	
		
	// high
	//labelPrecision = toPriceFixVal(Number(high));
	//high = Number(high).toFixed(labelPrecision);
	high = formatNumber(high);
	
	// low
	//labelPrecision = toPriceFixVal(Number(low));
	//low = Number(low).toFixed(labelPrecision);
	low = formatNumber(low);
	
	changepercent = formatNumber(changepercent);
	
	// date
	var date = new Date( timestamp * 1000 );	
	date = String(date).split(" ");
	

	htmlValues = {
	    "link":link,
	    "name":name,
	    "symbol":symbol,
	    "change":stockInfoPriter( change, "-" ),
	    "price":stockInfoPriter( price, "-" ),
	    "changepercent":stockInfoPriter( changepercent, "-" ) + "%",
	    "className":className,
	    "imgName":imgName,
	    "high":stockInfoPriter( high, "-" ),
	    "low":stockInfoPriter( low, "-" ),
	    "volume":stockInfoPriter( getVolumeCharacterFlag( volume ), "-" ),
	    "timestamp":timestamp,
	    "date":date,
	    "updatetime":updatetime,
	    "exchange":exchange
	};
	
	detailStockItem = htmlValues; //전역변수에 저장
    
	displayDetail( htmlValues ); //detial 페이지 출력
	
	Chart.setRangeBtn();//v0.4 modify
	if ( !skipChart ) {
	   Chart.init(); 
	}
	
}



/**
 * main > dateil display
 * 
 */
function displayDetail( htmlValues ) {
	
	//stock name
	var detailTitle = (htmlValues.name.length>16)? htmlValues.name.substring(0,14) + "..." : htmlValues.name;
	var detailHeaderHtml = "";
    detailHeaderHtml += "<div class=\"title\">" + detailTitle + "</div>";
    detailHeaderHtml += "<div class=\"exchange\"><p>" + htmlValues.exchange + "</p></span>";
    if ( detailStockSymbolArray.length > 1 ) {
        detailHeaderHtml += "<span class=\"arrowPrev\" onmousedown=\"pressReverseBtn(this);\" onclick=\"rollingDetail( '" + htmlValues.symbol + "', -1);\"></span>";
        detailHeaderHtml += "<span class=\"arrowNext\" onmousedown=\"pressReverseBtn(this);\" onclick=\"rollingDetail( '" + htmlValues.symbol + "', 1);\"></span>";
    }
	document.getElementById("detailHeader").innerHTML = detailHeaderHtml;
	
	//change box
	document.getElementById("detailChangeBox").className = htmlValues.className;
	
	//price
	document.getElementById("detailPrice").innerHTML = commify( htmlValues.price );
	
	//change value
	/*
	if(htmlValues.change > 0){
		if(htmlValues.change > 99999){
			htmlValues.change = getVolumeCharacterFlag(htmlValues.change);
		}
    }
    */
	document.getElementById("detailChangeValue").innerHTML = "<img src=\"" + htmlValues.imgName + "\" id=\"detailChangeImg\" />&nbsp;" + commify(htmlValues.change);
	
	//change percent
	document.getElementById("detailChangePercent").innerHTML = htmlValues.changepercent;

	//high
	document.getElementById("detailHigh").innerHTML = commify(htmlValues.high);
	
	//low
	document.getElementById("detailLow").innerHTML = commify(htmlValues.low);
	
	//volume
	document.getElementById("detailVolume").innerHTML = htmlValues.volume;
	
	//time
	//document.getElementById("detailTime").innerHTML = htmlValues.date[2] + " " + htmlValues.date[1];
	
	//link
	document.getElementById("detailLink").setAttribute("onclick", "openURL(\"" + htmlValues.link + "\");");
	
	//출력될 마지막 업데이트 시간
	var updateCal = new Date( htmlValues.updatetime );
	var lastUpdated = dFormat.getDateFormat( ( 1900 + updateCal.getYear() ) + "/" + ( updateCal.getMonth() + 1 ) + "/" + updateCal.getDate(), updateCal.getHours() + ":" + updateCal.getMinutes() );
	
    //lastupdate
	document.getElementById("detailStockLoastUpdateTimeText").innerHTML = "<img src=\"images/common/ic_i_date.png\" />" + lastUpdated;
	
	//refresh
	//document.getElementById("detailStockRefreshBtn").setAttribute("onclick", "refreshDetail('" + htmlValues.symbol + "');");
	
	
	if ( backPoint == "search" ) {
	    document.getElementById("detailStockMarketListBtn").innerHTML = GetMessage("Add");
	    document.getElementById("detailStockMarketListBtn").setAttribute("onclick", "backPoint='main';selectSymbol( '"+htmlValues.symbol+"', '"+changeSpecialChar( htmlValues.name )+"', '"+htmlValues.exchange+"')" );
	    document.getElementById("detailStockBackBtn").setAttribute("onclick", "goBackByPoint('search')");
	} else {
	    document.getElementById("detailStockMarketListBtn").innerHTML = GetMessage("Market list");
	    document.getElementById("detailStockMarketListBtn").setAttribute("onclick", "mainBack.setInfo({id:'detail', symbol:'"+ChartData.symbol+"', detail:'idle'});navi.go('main');");
	    document.getElementById("detailStockBackBtn").setAttribute("onclick", "goBackByPoint('idle')");
	}
}


/**
 * rolling detail
 * 
 */
function rollingDetail( rqCurrSymbol, rqDirection ) {
    
    if ( detailStockSymbolArray && detailStockSymbolArray.length > 0 ) {
        
        var direction = rqDirection;
        if ( !direction || direction != -1 ) direction = 1;
        
        
        var currIndex = 0;
        for ( var i=0; i<detailStockSymbolArray.length; i++ ) {
            if ( detailStockSymbolArray[ i ] == rqCurrSymbol ) {
                currIndex = i;
            }
        }
        
        
        var nextIndex = 0;
        if ( direction < 0 ) { //prev
            if ( currIndex == 0 ) {
                nextIndex = detailStockSymbolArray.length - 1;
            } else {
                nextIndex = currIndex - 1;
            }
        } else { //next
            if ( currIndex == detailStockSymbolArray.length - 1 ) {
                nextIndex = 0;
            } else {
                nextIndex = currIndex + 1;
            }
        }
        
        goDetail( null, detailStockSymbolArray[ nextIndex ] );
    }
}






/**
 * 주식 정보 출력용
 * 
 */
function stockInfoPriter( str, defaultStr ) {
    
    if ( str == null || str == undefined || str == "NaN" || str == "NaN%" || str == "N/A" || str == "N/A%" || str == "-%" || str == "-" ) return defaultStr;
    else return str;
}




/**
 * detail update
 */
function goChartUpdate(){
	
	ChartData.update = true;
	ChartData.range = "1d";
	
	//globals.updateFlag = true;

	var baseUrl = baseParam["common"];

	baseUrl += "<query id='0' timestamp='"+ Math.floor( (new Date()).getTime() / 1000 ) + "' type='getquotes'><list>";
	
	var paramSymbol = "<symbol>" + ChartData.symbol + "</symbol>";
	var endUrl = "</list></query></request>";
	var param = baseUrl + paramSymbol + endUrl;
	
	globals.runningMethod = goChartUpdate;
	getXMLHTTPRequestPost(url, callbackStockData, param);
}




/**
 * market list request
 * 
 */
function getMarketData(){
	
	var saveXml = getPreferenceForKey("marketList");
	
	if(procXmlNode.isNull(saveXml)){
		return;
	}
	
	var paramSymbol = "";
	var saveSymbol;
	var itemList = getTextToXmlDOM(saveXml);
		itemList = itemList.getElementsByTagName("item");

	for(var i=0;i<itemList.length;i++){
		saveSymbol = getXmlData(itemList[i],"symbol");
		paramSymbol += "<symbol>" + saveSymbol + "</symbol>";
	}
    
    globals.updateFlag = true;
	
	var baseUrl = baseParam["common"];

	baseUrl += "<query id='0' timestamp='"+ Math.floor( (new Date()).getTime() / 1000 ) + "' type='getquotes'><list>";
			   
	var endUrl = "</list></query></request>";
	var param = baseUrl + paramSymbol + endUrl;
	
	updateFlag = true;
	
	globals.runningMethod = getMarketData;              
	getXMLHTTPRequestPost(url, callbackStockData, param);
	
}




/**
 * main > more > delete stock list init
 * 
 */
function deleteStockLoad() {
    
    var saveXml = getPreferenceForKey("marketList"); //저장된 market list
    var itemList = getTextToXmlDOM(saveXml); //dom 생성
    var item = itemList.getElementsByTagName("item");
    
    var deleteStockList = new Array();
    
	if( !procXmlNode.isNull( saveXml ) ){ //market list 가 존재한다면
	        
    	var name,symbol;
    	
    	for( var i=0; i<item.length; i++ ) {
    		
    		symbol = getXmlData(item[i],"symbol"); //종목 key
    		name = unescape( getXmlData(item[i],"name") ); //종목명
    		
    		//if(name.length > 16) name = name.substring(0,14) + "..."; //delete화면에서 말줄임 삭제
    		
    		var stockParam = {
    		    "symbol" : symbol,
    		    "name" : name
    		};
    		deleteStockList.push( stockParam );
    		
    	}
	}
	
	deleteCheckArray = new Array();
	
	displayDeleteStockList( deleteStockList );
    
}




/**
 * main > more > delete stock list display
 * 
 */
function displayDeleteStockList( rqStockArray ) {
    
    if ( rqStockArray && rqStockArray.length > 0 ) {
        
        var appendHtml = "";
        
        appendHtml += "<ul>";
        appendHtml += "<li class=\"selectAll\" onmousedown=\"pressReverseBtn(this);\" onclick=\"deleteCheckAllStock();\">";
        appendHtml += "	<dl>";
        appendHtml += "		<dt><table><tr><td>" + GetMessage("Select All") + "</td></tr></table></dt>";
        appendHtml += "		<dd id=\"deleteStockItem_All\" class=\"non_check\"><img src=\"images/common/ic_check_non.png\" /></dd>";
        appendHtml += "	</dl>";
        appendHtml += "</li>";
        
        for ( var i=0; i<rqStockArray.length; i++ ) {
            
            var item = rqStockArray[i];
            
            appendHtml += "<li class=\"\" onmousedown=\"pressReverseBtn(this);\" onclick=\"deleteCheckStock('" + item.symbol + "');\">";
            appendHtml += "	<dl>";
            appendHtml += "		<dt><table><tr><td>" + item.name + "</td></tr></table></dt>";
            appendHtml += "		<dd id=\"deleteStockItem_" + item.symbol + "\" class=\"non_check\"><img src=\"images/common/ic_check_non.png\" /></dd>";
            appendHtml += "	</dl>";
            appendHtml += "</li>";
            
        }
        
        appendHtml += "</ul>";
        
        document.getElementById( "deleteStockList" ).innerHTML = appendHtml;
        document.getElementById("deleteStockBtn").setAttribute("class", "btn1 dim");
        document.getElementById("deleteStockBtn").setAttribute("onmousedown", "");
        document.getElementById("deleteStockBtn").setAttribute("onclick", "");
    }
}



/**
 * main > more > delete list > select all
 * 
 */
function deleteCheckAllStock() {
    
    var allChkObj = document.getElementById( "deleteStockItem_All" );
    var action = ( !allChkObj.value || allChkObj.value == "unsel" ) ? "sel" : "unsel";
    var newDeleteCheckArray = new Array();
    
    var saveXml = getPreferenceForKey("marketList"); //저장된 market list
    var itemList = getTextToXmlDOM(saveXml); //dom 생성
    var item = itemList.getElementsByTagName("item");
    
	if( !procXmlNode.isNull( saveXml ) ){ //market list 가 존재한다면
    	var symbol;
    	for( var i=0; i<item.length; i++ ) {
    	    symbol = getXmlData(item[i],"symbol");
    	    if ( action == "sel" ) {
    	        newDeleteCheckArray.push( symbol );
    	        document.getElementById( "deleteStockItem_" + symbol ).innerHTML = "<img src=\"images/common/ic_check.png\" />";
				document.getElementById( "deleteStockItem_" + symbol ).setAttribute("class", "");
    	    } else {
    	        document.getElementById( "deleteStockItem_" + symbol ).innerHTML = "<img src=\"images/common/ic_check_non.png\" />";
				document.getElementById( "deleteStockItem_" + symbol ).setAttribute("class", "non_check");
    	    }
    	}
	}
	
	if ( action == "sel" ) {
	    allChkObj.value = "sel";
	    allChkObj.innerHTML = "<img src=\"images/common/ic_check.png\" />";
		allChkObj.setAttribute("class", "");
	} else {
	    allChkObj.value = "unsel";
	    allChkObj.innerHTML = "<img src=\"images/common/ic_check_non.png\" />";
		allChkObj.setAttribute("class", "non_check");
	}
	
	deleteCheckArray = newDeleteCheckArray;
	
	// v0.05 수정
    if(!!deleteCheckArray && deleteCheckArray.length > 0) {
        document.getElementById("deleteStockBtn").setAttribute("class", "btn1");
        document.getElementById("deleteStockBtn").setAttribute("onmousedown", "pressReverseBtn(this);");
        document.getElementById("deleteStockBtn").setAttribute("onclick", "deleteStock();");
    } else {
        document.getElementById("deleteStockBtn").setAttribute("class", "btn1 dim");
        document.getElementById("deleteStockBtn").setAttribute("onmousedown", "");
        document.getElementById("deleteStockBtn").setAttribute("onclick", "");
    }
		
}





var deleteCheckArray = new Array(); //삭제 대기열

/**
 * main > more > delete list > select stock
 * 
 */
function deleteCheckStock( rqSymbol ) {
    
    var action;
    
    if ( deleteCheckArray && deleteCheckArray.length > 0  ) {
        
       var newDeleteCheckArray = new Array();
       for ( var i=0; i<deleteCheckArray.length; i++ ) {
            if ( deleteCheckArray[ i ] == rqSymbol ) {
                action = "unsel";
            } else {
                newDeleteCheckArray.push( deleteCheckArray[ i ] );
            }
        }
        deleteCheckArray = newDeleteCheckArray;
    }
    
    if ( action != "unsel" ) {
        deleteCheckArray.push( rqSymbol );
        action = "sel";
    }
    
    document.getElementById( "deleteStockItem_All" ).value = "unsel";
    document.getElementById( "deleteStockItem_All" ).innerHTML = "<img src=\"images/common/ic_check_non.png\" />";
	document.getElementById( "deleteStockItem_All" ).setAttribute("class", "non_check");
    
    var targetObj = document.getElementById("deleteStockItem_" + rqSymbol);
    
    if ( targetObj ) {
        
        if ( action == "sel" ) {
            targetObj.innerHTML = "<img src=\"images/common/ic_check.png\" />";
			targetObj.setAttribute("class", "");
        } else if ( action == "unsel" ) {
            targetObj.innerHTML = "<img src=\"images/common/ic_check_non.png\" />";
			targetObj.setAttribute("class", "non_check");
        }
    }
    
    if(document.getElementById("deleteStockList").innerHTML.match(/ic_check_non.png/gim).length==1){
        document.getElementById( "deleteStockItem_All" ).value = "sel";
	    document.getElementById( "deleteStockItem_All" ).innerHTML = "<img src=\"images/common/ic_check.png\" />";
		document.getElementById( "deleteStockItem_All" ).setAttribute("class", "");
    }
    
    // v0.05 수정
    if( !!deleteCheckArray && deleteCheckArray.length > 0) {
        document.getElementById("deleteStockBtn").setAttribute("class", "btn1");
        document.getElementById("deleteStockBtn").setAttribute("onmousedown", "pressReverseBtn(this);");
        document.getElementById("deleteStockBtn").setAttribute("onclick", "deleteStock();");
    } else {
        document.getElementById("deleteStockBtn").setAttribute("class", "btn1 dim");
        document.getElementById("deleteStockBtn").setAttribute("onmousedown", "");
        document.getElementById("deleteStockBtn").setAttribute("onclick", "");
    }
}




/**
 * main > more > delete list > delete exec 
 * 
 */
function deleteStock() {
    
    if ( deleteCheckArray && deleteCheckArray.length > 0 ) {
        globals.isRunning = true;
        
        var saveXml = getPreferenceForKey("marketList");
    	var saveSymbol;
    	var deleteSymbol;
    	var saveXmldom = getTextToXmlDOM(saveXml);
    	var saveItemList = saveXmldom.getElementsByTagName("item");
    	var newSaveXmldom = getTextToXmlDOM(saveXml);
    	var newSaveItemList = newSaveXmldom.getElementsByTagName("item");
    	
    	
    	for ( var i=0; i<deleteCheckArray.length; i++ ) {
    	    
    	    deleteSymbol = deleteCheckArray[i];
    	    
    	    for ( var j=0; j<saveItemList.length; j++ ) {
    	        
    	         saveSymbol = getXmlData(saveItemList[j],"symbol");
    	        
                 if ( deleteSymbol == saveSymbol ){
        		    //v0.4 modify
        		    //setPreferenceForKey( "", "chart" + deleteSymbol );
        			saveItemList[j].parentNode.removeChild(saveItemList[j]);
        		}
    	    }
    	}
    	
    	saveItemList = saveXmldom.getElementsByTagName("item");
    	
    	
    	if(saveItemList.length < 1){
    		setPreferenceForKey("", "marketList");
    		globals.isRunning = false;
    		showMessagePopup( GetMessage("Deleted."), "navi.go('main')");
    	}else{
    	    saveMarketListWithDupCheck(DomTools.getXmlText(saveXmldom));		
    		//setPreferenceForKey(DomTools.getXmlText(saveXmldom), "marketList");
    		globals.isRunning = false;
    		showMessagePopup( GetMessage("Deleted."), "navi.go('main')");
    	}
    }
}


var tempOrdersArray;

/**
 * main > more > change orders init
 * 
 */
function changeOrdersLoad() {
    
    document.getElementById("chageOrdersList").innerHTML = "";
    
    var saveXml;
    if ( tempOrdersArray && tempOrdersArray != "" ) {
        saveXml = tempOrdersArray;
    } else {
        saveXml = getPreferenceForKey("marketList"); //저장된 market list
        tempOrdersArray = getPreferenceForKey("marketList");
    }
    
    
    
    var itemList = getTextToXmlDOM(saveXml);
    var item = itemList.getElementsByTagName("item");
    
    var changeOrdersStockList = new Array();
    
	if( !procXmlNode.isNull( saveXml ) ){ //market list 가 존재한다면
	        
    	var name,symbol;
    	
    	for( var i=0; i<item.length; i++ ) {
    		
    		symbol = getXmlData(item[i],"symbol"); //종목 key
    		name = unescape( getXmlData(item[i],"name") ); //종목명
    		
    		//if(name.length > 16) name = name.substring(0,14) + "..."; //말줄임 삭제
    		
    		var stockParam = {
    		    "symbol" : symbol,
    		    "name" : name
    		};
    		changeOrdersStockList.push( stockParam );
    		
    	}
	}
	
	displayChangeOrders( changeOrdersStockList );
    
}


/**
 * main > more > change orders display
 *  
 */
function displayChangeOrders( rqStockArray ) {
    
    if ( rqStockArray && rqStockArray.length > 0 ) {
        
        var appendHtml = "";
        
        appendHtml += "<ul>";
        
        for ( var i=0; i<rqStockArray.length; i++ ) {
            
            var item = rqStockArray[i];
            
            appendHtml += "<li>";
            appendHtml += "	<dl>";
            if(i==0)// v0.05 수정
                appendHtml += "		<dt><img src=\"images/common/ic_up_dim.png\" /><img src=\"images/common/ic_down_off.png\" onmousedown=\"pressReverseBtn(this);\" onclick=\"setItemSeq('" + item.symbol + "', 1 );\" /></dt>";
            else if(i == rqStockArray.length-1)
                appendHtml += "		<dt><img src=\"images/common/ic_up_off.png\" onmousedown=\"pressReverseBtn(this);\" onclick=\"setItemSeq('" + item.symbol + "', -1 );\" /><img src=\"images/common/ic_down_dim.png\" /></dt>";
            else
                appendHtml += "		<dt><img src=\"images/common/ic_up_off.png\" onmousedown=\"pressReverseBtn(this);\" onclick=\"setItemSeq('" + item.symbol + "', -1 );\" /><img src=\"images/common/ic_down_off.png\" onmousedown=\"pressReverseBtn(this);\" onclick=\"setItemSeq('" + item.symbol + "', 1 );\" /></dt>";
            appendHtml += "		<dd><table><tr><td>" + item.name + "</td></tr></table></dd>";
            appendHtml += "	</dl>";
            appendHtml += "</li>";
            
        }
        
        appendHtml += "</ul>";
        
        document.getElementById( "chageOrdersList" ).innerHTML = appendHtml;
    }
    
}


/**
 * 주식 순서 변경 저장
 * 
 */
function changeOrders() {
    globals.isRunning = true;
    setPreferenceForKey( tempOrdersArray, "marketList" );
    tempOrdersArray = null;
    globals.isRunning = false;
    showMessagePopup( GetMessage("Changed."), "navi.go('main')");
}

/**
 * 주식 순서 변경 취소
 * 
 */
function cancelChangeOrders() {
    
    tempOrdersArray = null;
    navi.go('main');
}



/**
 * 주식 항목의 순서를 변경
 * 
 * @param rqSymbolName 심볼명
 * @param rqDirection 이동 방향 ( 1 : 다음 / -1 : 이전 )
 */
function setItemSeq( rqSymbolName, rqDirection ) {
    
    var symbolName = rqSymbolName;
    var direction = rqDirection;
    
    var targetItem;
    var checkFlag = false;
    
	var saveData = getTextToXmlDOM( tempOrdersArray ); //저장된 데이터
	
	var itemList = saveData.getElementsByTagName( "item" ); //주식 항목 목록
    
    var beforeItemList = new Array(); //기준점 이전의 목록
    var afterItemList = new Array(); //기준점 이후의 목록
    
    
    for ( var i=0; i<itemList.length; i++ ) {    
        var item = itemList[i];
        var saveSymbol = getXmlData( item, "symbol" );
        
        if ( saveSymbol == symbolName ) { //대상 항목 이라면
            targetItem = item;
            checkFlag = true;
        } else {
            if ( !checkFlag ) beforeItemList.push( item ); //기준 이전의 목록에 추가
            else afterItemList.push( item ); //기준 이후의 목록에 추가
        }
    }
        
    if ( targetItem ) {
        
        var bakItem;
        if ( direction > 0 ) { //다음
            bakItem = ( afterItemList.length > 0 ) ? afterItemList[ 0 ] : null; //교체 대상 항목
            afterItemList.shift(); //shift
        } else { //이전
            bakItem = ( beforeItemList.length > 0 ) ? beforeItemList[ beforeItemList.length - 1 ] : null; //교체 대상 항목
            beforeItemList.pop(); //pop
        }
        
        var parentNode = targetItem.parentNode; //부모노드
        if ( targetItem ) parentNode.removeChild( targetItem ); //원래 목록에서 대상 제거
        if ( bakItem ) parentNode.removeChild( bakItem ); //원래 목록에서 교체 대상 제거
        for ( var i=0; i<afterItemList.length; i++ ) {
            parentNode.removeChild( afterItemList[ i ] ); //원래 목록에서 기준점 이후 목록 제거
        }
        
        if ( direction > 0 ) {
            if ( bakItem ) parentNode.appendChild( bakItem );
            if ( targetItem ) parentNode.appendChild( targetItem );
        } else {
            if ( targetItem ) parentNode.appendChild( targetItem );
            if ( bakItem ) parentNode.appendChild( bakItem );
        }
        for ( var i=0; i<afterItemList.length; i++ ) {
            parentNode.appendChild( afterItemList[ i ] );
        }
        
        itemList = saveData.getElementsByTagName( "item" );
        
        tempOrdersArray = DomTools.getXmlText(saveData);
        
        changeOrdersLoad();
           
    }
    
}


/**
 * setting init
 * 
 */
function settingLoad() {
    
    tempSetUpdateTime = "0";
    
    g_scUpdateCheckd = getPreferenceForKey("SetScroll");
    if ( !setUpdateTime || setUpdateTime == "" ) setUpdateTime = "0";
    
	var settingTime = setUpdateTime;
	var settingScroll = g_scUpdateCheckd;
	
	
	var autoRefreshTextObj = document.getElementById("settingAutoRefreshTimeText");
	if ( settingTime == "30" ) {
	    autoRefreshTextObj.innerHTML = GetMessage("Every 30 minutes");
	} else if ( settingTime == "60" ) {
	    autoRefreshTextObj.innerHTML = GetMessage("Every 1 hour");
	} else if ( settingTime == "180" ) {
	    autoRefreshTextObj.innerHTML = GetMessage("Every 3 hours");
	} else {
	    settingTime = "0";
	    autoRefreshTextObj.innerHTML = GetMessage("None");
	}
	
	
	var autoScrollChkObj = document.getElementById("settingAutoScrollingItem");
	if ( settingScroll && settingScroll == "on" ) {
	    autoScrollChkObj.innerHTML = "<img src=\"images/common/ic_radio_on.png\" />";
	} else {
	    autoScrollChkObj.innerHTML = "<img src=\"images/common/ic_radio_off.png\" />";
	}
    
}


/**
 * toggle auto scrolling setting
 * 
 */
function toggleAutoScrollingSet() {
    
    if ( globals.isRunning ) {
        return;
    }
    globals.isRunning = true;
    
    var autoScrollChkObj = document.getElementById("settingAutoScrollingItem");
	if ( g_scUpdateCheckd && g_scUpdateCheckd == "on" ) {
	    autoScrollChkObj.innerHTML = "<img src=\"images/common/ic_radio_off.png\" />";
	    g_scUpdateCheckd = "off";
	} else {
	    autoScrollChkObj.innerHTML = "<img src=\"images/common/ic_radio_on.png\" />";
	    g_scUpdateCheckd = "on";
	}
	setPreferenceForKey( g_scUpdateCheckd, "SetScroll" );
	
	globals.isRunning = false;
	
}



/**
 * auto refresh settig init
 * 
 */
function settingAutoRefreshLoad() {
	  
	selectAutoRefreshItem(setUpdateTime);
}



var tempSetUpdateTime = "0";

/**
 * auto refresh 항목 선택
 * 
 */
function selectAutoRefreshItem( value ){

	var ulObj = document.getElementById("settingAutoRefreshList");
	var liObj = ulObj.getElementsByTagName("LI");
	var imgObj = ulObj.getElementsByTagName("IMG");
	var liName;
	tempSetUpdateTime = value;
	
	for(var i=0;i<liObj.length;i++){
		
		liName = liObj[i].getAttribute("name");

		if(liName == value){
			
			imgObj[i].src = "images/common/ic_radio_on.png"; 
		}else{
			
			imgObj[i].src = "images/common/ic_radio_off.png";	
		}	
	}
}



/**
 * auto refresh 설정 저장
 * 
 */
function saveAutoRefreshTime() {
    
    if ( globals.isRunning ) {
        return;
    }
    globals.isRunning = true;
    
    setUpdateTime = tempSetUpdateTime;
    
    setPreferenceForKey((new Date()).toUTCString(),"lastUpdateTime");
	setPreferenceForKey(setUpdateTime, "settingTime");
	goUpdate();
	
	globals.isRunning = false;
    navi.go('setting');
}


/**
 * auto refresh
 * 
 */
function goUpdate(){

    clearTimeout(goUpdateTimer);

    var perValue = getPreferenceForKey("settingTime");
    
    if(perValue == "0") return;
    
    // 0시 기준으로 업데이트
    var nowDate = new Date();
    var lastUpdateTime = new Date(getPreferenceForKey("lastUpdateTime"));
    var nPer = Number(perValue);
    var rNow = nPer - ((nowDate.getHours()*60 + nowDate.getMinutes())%nPer);
    var _GUnow = new Date(nowDate.getYear(), nowDate.getMonth(), nowDate.getDate(), nowDate.getHours(), nowDate.getMinutes());
    var _GUlast = new Date(lastUpdateTime.getYear(), lastUpdateTime.getMonth(), lastUpdateTime.getDate(), lastUpdateTime.getHours(), lastUpdateTime.getMinutes());
    var _GUgap = (_GUnow-_GUlast)/(60*1000);
    var _GUlastIn = getPreferenceForKey("lastInterval");
    _GUlastIn = isNaN(_GUlastIn) ? "0" : _GUlastIn;
    if((rNow >= nPer && _GUgap != 0) || (_GUgap>Number(_GUlastIn) && Number(_GUlastIn) > 0)) { // 대기화면에서 활성화됐을경우 추가
        setPreferenceForKey(nowDate.toUTCString(), "lastUpdateTime"); //v0.4 modify
        if ( getCurrent() == "idle" || getCurrent() == "main" || getCurrent() == "detail" ) {
            
            if (
                document.getElementById("refresh").style.display != "block"
                && document.getElementById("networkerror").style.display != "block"
                && document.getElementById("accesserror").style.display != "block"            
            ) {
                getMarketData();
            }
        }
    }
    setPreferenceForKey(rNow, "lastInterval"); // 대기화면에서 활성화됐을경우 추가
    goUpdateTimer = setTimeout(goUpdate, rNow * 1000 * 60);
}



/**
 * chart date change(1d,5d,3m,6m,1y)
 * 
 */
function changeRange(range){

	ChartData.range = range;
	Chart.init();
}



function getFullName(name){

	switch(name){
		
		case "AMS": return "Amsterdam Exchange";
		case "ASE": return "AMEX";
		case "ASQ": return "AMEX Consolidated Issue";
		case "ASX": return "Australian Exchange";
		case "BER": return "Berlin Exchange";
		case "BRU": return "Brussels Exchange";
		case "BSE": return "Bombay Exchange";
		case "BUE": return "Buenos Aires Exchange";
		case "CPH": return "Copenhagen Exchange";
		case "DJI": return "Dow Jones Indicies";
		case "DUS": return "Dusseldorf Exchange";
		case "FRA": return "Frankfurt Exchange";
		case "FRF": return "French Mutual Funds";
		case "FSI": return "FTSE International (Indices)";
		case "GER": return "Xetra Exchange";
		case "HAM": return "Hamburg Exchange";
		case "HKG": return "Hong Kong Exchange";
		case "IND": return "Indices";
		case "JKT": return "Jakarta Exchange";
		case "KBT": return "Kansas City Board of Trade";
		case "KLS": return "Kuala Lumpur Exchange";
		case "KOE": return "KOSDAQ";
		case "KSC": return "Korea Exchange (KOSCOM)";
		case "LSE": return "London Exchange";
		case "MAD": return "Madrid Exchange";
		case "MCE": return "Madrid Exchange CATS";
		case "MEX": return "Mexican Exchange";
		case "MIL": return "Milan Exchange";
		case "MUN": return "Munich Exchange";
		case "NAS": return "Nasdaq";
		case "NMS": return "Nasdaq";
		case "NSI": return "National Stock Exchange of India";
		case "NYQ": return "NYSE Consolidated Issue";
		case "NYS": return "NYSE";
		case "OBB": return "OTC Bulletin Board Market";
		case "OPR": return "OPRA Options";
		case "OSL": return "Oslo Exchange";
		case "PAR": return "Paris Exchange";
		case "PHO": return "Philadelphia Options";
		case "PNK": return "OTC Pink Sheet";
		case "SAO": return "Sao Paulo Exchange";
		case "SES": return "Singapore Exchange";
		case "SET": return "Thai Exchange";
		case "SHH": return "Shanghai Exchange";
		case "SOM": return "Swedish Options";
		case "STO": return "Stockholm Exchange";
		case "STU": return "Stuttgart Exchange";
		case "TAI": return "Taiwan Exchange";
		case "TLV": return "Tel Aviv Exchange";
		case "TOR": return "Toronto Exchange";
		case "TWO": return "Taiwan OTC Exchange";
		case "VAN": return "Canadian Venture Exchange";
		case "VTX": return "Virtual X";
		case "ZRH": return "Zurich Exchange";
		default	  : return name;
	}
}



/**
 * text byte check
 * 
 */
function getByteLength(str) {

	var len = 0;

	if(str == null)
		return 0;

	for(var i = 0; i < str.length; i++) {
 		var c = escape(str.charAt(i));
 			if(c.length == 1) len++;
 			else if(c.indexOf("%u") != -1) len += 2;
 			else if(c.indexOf("%") != -1) len += c.length / 3;
	}

	return len;
}

var isClosing = false;

function onClose(event, mode){
    
    goCancel();
    procBtnReverse.end();
    globals.updateFlag = false;
    updateFlag = false;
    if ( !isClosing ) {
        
        var bodyObj = document.getElementsByTagName("BODY")[0];
    	bodyObj = bodyObj.childNodes;
    	
    	var childObjId;
    	for(var i=0;i<bodyObj.length;i++){
    		
    		if(bodyObj[i].tagName == "DIV"){
    			childObjId = bodyObj[i].getAttribute("id");
    			if(childObjId != null && childObjId != "undefined" && childObjId != "" && bodyObj[i].style.display != "none"){
    				bodyObj[i].style.display = "none";
    			}
    		}
    	}
    	
    	showLayer("idle");
        
    }
    
    
    
    isClosing = true;
    try {
    	if ( nextExecTimer ) {
    	    clearTimeout(nextExecTimer);
    	    nextExecTimer = null;
    	}
    } catch (e) { }
    
    if ( globals.isRunning || procBtnReverse.runningBtnFlag ) {
        setTimeout( function(){ onClose(); }, 200 );
        return;
    }
    
	
	// request close
	try{
		if(globals.timerId) {
			clearTimeout(globals.timerId);
			globals.timerId= null;
		}
		if(globals.runningRequest){
			globals.runningRequest.req.abort();
		}
		
		globals.isRunning = false;
		
	}catch(e){ }
	
	
	try{
		if(onCloseMethod && onCloseMethod != null && onCloseMethod != "undefined" && onCloseMethod != ""){
			typeof(onCloseMethod) == "string" ? eval(onCloseMethod).call() : onCloseMethod.call();
			
		}else{
			navi.go("idle");
		}
		
	}catch(e){
		navi.go("idle");
	}
	
	
	isClosing = false;
	
}

/*
 * main back 관련
 */

var mainBack = {
    
    backInfo : { id:'', symbol:'', detail:''},
    
    setInfo : function(conf) {
        if(!!conf.id) mainBack.backInfo.id = conf.id;
        if(!!conf.symbol) mainBack.backInfo.symbol = conf.symbol;
        if(!!conf.detail) mainBack.backInfo.detail = conf.detail;
    },
    
    goBack : function() {
        try{
            if(mainBack.backInfo.id == 'idle')
                navi.go('idle');
            else {
                if(!!!mainBack.backInfo.symbol || typeof mainBack.backInfo.symbol != 'string')
                    return;
            	var itemList = getTextToXmlDOM(getPreferenceForKey("marketList"));
            	item = itemList.getElementsByTagName("item");
          
            	var saveSymbol;
            	var _flag = false;
            	
            	for ( var i=0; i<item.length; i++ ) {
            		saveSymbol = getXmlData(item[i],"symbol");
            		
            		if(saveSymbol == mainBack.backInfo.symbol){
            			_flag = true;
            			break;
            		}
            	}
            	
            	if(_flag) goDetail(null, mainBack.backInfo.symbol);
            	else if(item.length>0) goDetail(null, getXmlData(item[0],"symbol"));
            	else navi.go('idle');
            }
        } catch(e) {}
    }
    
}

var seqLoading;

var refressh_animation = {
	
	index : 0,

	animation : function(id) {
		try{
		    if(id == 'ani_refresh') {
		        
		        refressh_animation.index++;
		        if( refressh_animation.index > 7 ) refressh_animation.index = 0; //0~7
	        
		        document.getElementById(id).src = 'images/common/ani0'+refressh_animation.index+'_bg.png';
		    }
		    else {
		        
		        refressh_animation.index++;
		        if( refressh_animation.index > 7 ) refressh_animation.index = 1; //1~7
		        
		        document.getElementById(id).style.backgroundImage = "url('images/common/full_ani0"+refressh_animation.index+"_bg.png')";
		    }
		} catch(e){}
	},
	
	start : function(id){
	    refressh_animation.stop();
		refressh_animation.animation(id);
		seqLoading = setInterval( function() { refressh_animation.animation(id); } , 200);
	},

	stop : function(){
	    try {
	        clearInterval(seqLoading);
	    } catch (e) { }
	}

}





function refreshIdleUpdateTime() {
    
    var obj = idleStockObjList[ rollingCounter ]; //출력할 obj 추출
            
    if ( obj ) {
        var updateCal = new Date( obj.idleUpdateTime );
        var idleUpdateTime = dFormat.getDateFormat( ( 1900 + updateCal.getYear() ) + "/" + ( updateCal.getMonth() + 1 ) + "/" + updateCal.getDate(), updateCal.getHours() + ":" + updateCal.getMinutes() );
        document.getElementById("idleInfo").innerHTML = idleUpdateTime;
    }
}




function refreshMainUpdateTime() {
    
    var saveXml = getPreferenceForKey("marketList"); //저장된 market list
	var itemList = getTextToXmlDOM(saveXml);
	itemList = itemList.getElementsByTagName("item");
	
	var mainUpdateTime;
	
	for ( var i=0; i<itemList.length; i++ ) {
	    var tmp = getXmlData(itemList[i],"updatetime");
	    if ( i == 0 ) mainUpdateTime = new Date( tmp );
	    if ( mainUpdateTime < new Date( tmp ) ) mainUpdateTime = new Date( tmp );
        if ( mainUpdateTime && mainUpdateTime != "" ) {
            var updateTimeHTML = "<img src=\"images/common/ic_i_date.png\" />";
            updateTimeHTML += dFormat.getDateFormat( ( 1900 + mainUpdateTime.getYear() ) + "/" + ( mainUpdateTime.getMonth() + 1 ) + "/" + mainUpdateTime.getDate(), mainUpdateTime.getHours() + ":" + mainUpdateTime.getMinutes() );
            document.getElementById( "updateTimeTxt" ).innerHTML = updateTimeHTML;
        }
	}
}



/**
 * Widget Local Time Change Event Listner
 * 
 */
var isTimeChangeRunning = false;

function onLocalTimeChanged( event, mode ) {
    
	if( isTimeChangeRunning ) return;
	
	isTimeChangeRunning = true;
	
	setTimeout( function() { isTimeChangeRunning = false; }, 3000 );
    
    try {
        
        
        /*
         * Auto scrolling 리셋
         */
        try {
            clearInterval( inTurn );
            inTurn = null;
        } catch (e) { }
        
        if ( g_scUpdateCheckd == 'on' && getCurrent() == "idle" ) {
            goAutoScroll();
        }


        /*
         * Request Timeout 리셋
         */
        if ( globals.runningRequest && globals.timerId ) {
            try {
            	clearTimeout( globals.timerId );
            	globals.timerId = null;
            } catch (e) { }
            
            globals.timerId = setTimeout( function () { cRequest.timeOut( globals.runningRequest.req ); }, timeoutSecs * 1000 );
        }
        
        

        /*
         * update time refresh
         */
        if ( !globals.isRunning || !procBtnReverse.runningBtnFlag ) {
            
            if ( getCurrent() == "idle" ) {
                
                idleClock(); //refresh idle clock
                refreshIdleUpdateTime(); //refresh idle update time
                
            } else if ( getCurrent() == "main" ) {
                
                refreshMainUpdateTime();
                
            } else if ( getCurrent() == "detail" ) {
                
                displayDetail( detailStockItem );
                
            }
            
        }
        
              
        setPreferenceForKey((new Date()).toUTCString(),"lastUpdateTime"); //refresh last update time
        
        goUpdate(); //exec auto refresh
        
    } catch (e) {
        isTimeChangeRunning = false;
    }
    
    isTimeChangeRunning = false;
}

function saveMarketListWithDupCheck( rqXmlText ) {
    
    
    if ( !rqXmlText || rqXmlText == "" ) {
        setPreferenceForKey( "", "marketList" );
        return;
    }
    
    
    var xmlDom = getTextToXmlDOM( rqXmlText );
    var itemList = xmlDom.getElementsByTagName("item");
    var newXmlText = "";
    var uniqSymbolArr = new Array();
    
    
    for ( var i=0; i<itemList.length; i++ ) {
        
        var checkSymbol = getXmlData( itemList[i], "symbol" );
        
        var dupFlag = false;
        for( var k=0; k<uniqSymbolArr.length; k++ ) {
            var savedSymbol = uniqSymbolArr[k];
            if ( checkSymbol == savedSymbol ) {
                dupFlag = true;
                break;
            }
        }
        if ( dupFlag == false ) {
            uniqSymbolArr.push( checkSymbol );
            newXmlText += DomTools.getXmlText( itemList[i] );
        }
        
    }
    
    if ( newXmlText && newXmlText != "" ) {
        var newSaveXml = "<itemlist>" + newXmlText + "</itemlist>"; 
        setPreferenceForKey( newSaveXml, "marketList" );
    }
    
} ������DCB:            
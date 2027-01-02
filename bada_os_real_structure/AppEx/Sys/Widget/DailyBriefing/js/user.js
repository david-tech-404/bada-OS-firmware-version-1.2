var lang = getLanguage();

//국가별css load
document.write( '<link href="./'+getLanguage()+'/css/common.css" type="text/css" rel="stylesheet" />' ) ;

var divInitMethod = {idle:'idleLoad'}	//각 페이지(layer)를 로드할 때 실행되어야 하는 method 셋팅


var divWidths = { idle:458 } //각 페이지(layer)의 가로 size
var divHeights = { idle:545 } //각 페이지(layer)의 세로 size

globals.maxWidth = '480';
globals.maxHeight = '800';

var apRollingTimer;
var apAutoRefreshTimer;

var contentClass = ["accuweather", "yahoo", "ap", "scheduler"];

var firstLoad = 0; // 첫 로드인지 확인
var accuinTurn;
var enableCnt = 0;
var enableContent = new Array();
var testSaveXmlarr = new Array();  // 테스트 xml 저장
var callbackCount = 0;  //테스트 카운트
var comNum = 0;
var cdi = "0";

var dailys = new Object();
dailys.isRunning = false;
dailys.lastChangeEventTime = null;
dailys.runningStartTime = null;
dailys.isRunningBack = false;
dailys.isRunningBackStop = false;
var retryFlag = false;
/***taptocon***/
var ap_enable = true;
var accu_enable = true;
var yahoo_enable = true;
var Mcc = "";
var Mnc = "";

function pageInit(){
	
	setCacheObject((new Date()).toUTCString(),"acc_lastUpdateTime"); // 대기화면에서 활성화됐을경우 추가
	setCacheObject((new Date()).toUTCString(),"lastUpdateTime"); // 대기화면에서 활성화됐을경우 추가
	setCacheObject((new Date()).toUTCString(),"ap_lastUpdateTime"); // 대기화면에서 활성화됐을경우 추가
	
	financeSvcCheck();
	fncFinanceSvc();	
					
    addEventListener("infoalarmsettingchange", funcCatchEvent, false); // infoAlarm 세팅변경시
    addEventListener("calendarchange", init_scheduler, false); // 일정 변경시
    addEventListener("widgetsleepawakened", wakeupAuto, false);
    addEventListener("widgetlocaltimechanged", onLocalTimeChanged, false);
    
	hideLayer("con_div_1");
	hideLayer("con_div_2");
	hideLayer("con_div_3");
	
	navi.init("idle");
	
	navi.go("idle");

}


function goDailyApp(appMode){
	try{
		reqAllAbort();
		dailys.isRunningBackStop = true;
		retryFlag = false;
		widget.application.launcher.openDailyBriefing(appMode);  // real (new) 2010.03.03 결정
		//widget.application.launcher.openInfoAlarmSettingWnd();
		//widget.application.launcher.openDailyBriefing(appMode);
		//widget.SNS.launchFacebook('profile',appMode,0); //temp (old)
	}catch(e){
		alert("goDaily_"+appMode);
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
	
	setTimeout( function() { isTimeChangeRunning = false; }, 5000 );
    
    try {
        setCacheObject(new Date().toUTCString(), "acc_lastUpdateTime"); // AccuWeather refresh last update time
		setUpdateTimeAccu();
        
        /// 타임존 변경에 따른 시간 재출력 
//        var ap_enable = true;
//		var accu_enable = true;
//		var yahoo_enable = true;
		if(accu_enable){
	        var wdata = getCacheObject("wetherData");
	        if(wdata == "" || wdata == null){
	        	noDataview();
	        }else{
	        	wetherData = wdata;
				refreshUIScreen();
				accu_goAutoScroll();
	        }
		}
        ///
        setCacheObject((new Date()).toUTCString(),"lastUpdateTime"); // Y! finance refresh last update time
	        goUpdate(); 
        if(yahoo_enable){
	        yahoo_idleLoad();
			goAutoScroll();
        }	
		setCacheObject(new Date().toUTCString(),"ap_lastUpdateTime"); // Yonhap finance refresh last update time
			ap_goUpdate();
		if(ap_enable){
			parseApApiData(getApInfo());
			saveDataLoad();
			displayIdleAp();
			ap_goAutoScroll(ap_idleNewsObjList);
		}
		init_scheduler(); //스케쥴러 refresh
    } catch (e) {
        isTimeChangeRunning = false;
    }
    
    isTimeChangeRunning = false;
}


/*****************************************************************************************************************************************
 * POSITION SETTING & INIT IDLES
 *****************************************************************************************************************************************/

var isFinanceService = false;

function financeSvcCheck(){
		    /* dailybriefing.cfg (Yahoo_enabled=TRUE or Yahoo_enabled=FALSE) checking */
	 var path = "/Osp/Applications/a9n7k7w95d/Share/";  
	 var cfgfilename = "dailybriefing.cfg";
	 var substring_yahoo_disabled = "Yahoo_enabled=FALSE";
	 var cfgtext="";
		 try {
			  var temp = bondi.filesystem.resolve(path+cfgfilename);
			  var rstream = temp.open("r", "UTF-8");
				  cfgtext += rstream.read(0);
				  rstream.close();
		 }catch(e){
		     //alert(e.message);
		  isFinanceService = true;
		  return;
		 }
	 
	 if (cfgtext.indexOf(substring_yahoo_disabled) >= 0) isFinanceService = false;
	 else isFinanceService = true;
	 
	 return
	
/*	if(getSimInfo()){
		var mccOrganization = /^(232|206|238|234|235|244|208|262|202|274|272|222|204|242|268|214|240|228|284|219|280|230|248|216|247|246|294|260|226|231|293|250|259|722|724|730|732|740|704|334|714|716|734|706|602|425|419|420|286|424|639|621|655|640|510|502|515|525|520|452|404|405|470|454|466|302|450)$/;
        if( mccOrganization.test( Mcc ) ) {
        	isFinanceService = true;
        }else{
        	isFinanceService = false;
        }
	}else{
		isFinanceService = true;
	}*/
}

function fncFinanceSvc(){
	if(isFinanceService){
		divHeights = { idle:545 } //각 페이지(layer)의 세로 size
		showLayer("financeArea");
		document.getElementById("idleRefreshBg").setAttribute("class","idle_blank");
		document.getElementById("apArea").setAttribute("class","third ap");
		document.getElementById("scheduleArea").setAttribute("class","fourth schedule");		
	}else{
		divHeights = { idle:408 } //각 페이지(layer)의 세로 size
		hideLayer("financeArea");
		document.getElementById("idleRefreshBg").setAttribute("class","idle_blank2");
		document.getElementById("apArea").setAttribute("class","second ap");
		document.getElementById("scheduleArea").setAttribute("class","thirdRound schedule");
	}	
}

function funcCatchEvent(){
	idleLoad("back", "N");
}
function idleStopLoad(){
	reqAllAbort();
	idleLoad('GO', 'Y');
}
function idleLoad(param, isRefresh){
	
	dailys.isRunning = false;
	dailys.isRunningBack = false;
	dailys.isRunningBackStop = false;
	retryFlag = false;
	
	globals.refreshCnt = 0;

    if(firstLoad == 0){
        hideLayer("con_div_1");
        hideLayer("con_div_3");
        
        if(isFinanceService){
        	hideLayer("con_div_2");
        	hideLayer("quotesInfo");
        }
    }
    
    firstLoad = 1;
    
    loadInfoAlarmSettingValue();
    
    isExistFileData = false;
	isExistFileDataYah = false;
	isExistFileDataAp = false;
	
	try{
		if(isRefresh == "Y"){
			init_accuweather(1, "Y");
		}else{
			init_accuweather(1, "N");
		}
	}catch(e){
		//alert("AccuWeather Loading Fail!");
	}
	
	if(isFinanceService){
		try{
			if(isRefresh == "Y"){
				init_yahoo(2, "Y");
			}else{
				init_yahoo(2, "N");
			}
		}catch(e){
			//alert("Y! Finance Loading Fail!");
		}
	}
	
	try{
		if(isRefresh == "Y"){
			init_ap(3, "Y");
		}else{
			init_ap(3, "N");
		}
	}catch(e){
		//alert("AP News Loading Fail!");
	}
	
	init_scheduler();
	
}


var g_reloadSchedule = null;
// 스케쥴 reload (0:00 까지 남은시간 계산)
function reloadSchedule(){
	if(g_reloadSchedule){
		clearTimeout(g_reloadSchedule);
		g_reloadSchedule = null;
	}
	var now = new Date();
	var end = new Date();
	with(end) {
		setDate(now.getDate()+1);
		setHours(0);
		setMinutes(0);
		setSeconds(0);
		setMilliseconds(0);
	}
	var result = end - now;
	g_reloadSchedule = setTimeout( function(){init_scheduler();}, result+1000);
}

/*****************************************************************************************************************************************
 * ACCUWEATHER
 *****************************************************************************************************************************************/

var g_timerUpdateSwitch = null;
var cityList ="";
var cityList_ID ="";
var unitValue = "unit_cBox";
var temp_unitValue = "";
var updateValue = 0;
var _tempupdateValue = null;
var uplist = 4; 
var citysplit ="";
var cityIDsplit ="";
var xmlWeatherReq = null;
var xmlCityReq = null;
var wetherDisplay = false;
var nowCityID = "";
var backupCityID = "";
var nowCity = "";
var newData = null;
var newdata_Cnt = 0;
var wetherData = "";
var accuRollingCounter = -1;
var wakeUpAutoFlg =false;
var idleAccuObjList = new Array();
var accu_autoScroll;
var delay_time = null;
var backPoint = "idle";
var defaultCity = "";
var defaultCityID = "";
var dstList = "";
var dstList_ID = "";

var acc_posValue = 1;

var autoUpdateTimeList = new Array("None","3","6","12","24");

var chStock	= "0";
var chWeather = "";

var needAccuReqeust = false;

var tmpWeatherObjList;
var old_wetherData = "";
var now_req_cityId = "";
var retryCityID = "";
var now_retryCityID = "";

var successObject = new Object();
var successCnt = 0;

function wakeupAuto(){
	wakeUpAutoFlg=true;
	accu_goAutoScroll();
}

function parseWeatherApiData(apiXml){
	cityList = "";
	cityList_ID = "";
	

	updateValue = getXmlData(apiXml,"AutoRefresh");
	
	if(updateValue != null && updateValue != ""){
		if(updateValue == "1"){
			updateValue = "180";
		}else if(updateValue == "2"){
			updateValue = "360";
		}else if(updateValue == "3"){
			updateValue = "720";
		}else if(updateValue == "4"){
			updateValue = "1440";
		}
	}else{
		updateValue = "0";
	}
	
	if(getXmlData(apiXml,"AutoScroll") == "0"){
        accu_autoScroll = "off";
    }else{
        accu_autoScroll = "on";
    }   


	if(getXmlData(apiXml,"Unit") == "0"){
		unitValue = "unit_cBox";
	}else{
		unitValue = "unit_fBox";
	}
	
	var tmpCityList = apiXml.getElementsByTagName("City");
	
	for ( var i=0; i<tmpCityList.length; i++ ) {
		cityList += getXmlData(tmpCityList[i],"Name")+",";
		cityList_ID += getXmlData(tmpCityList[i],"Location")+",";
	}
	
	
	var accu_tmpdata = "";
	
	try{
		accu_tmpdata = getCacheObject("wetherData");
	}catch(e){}
    
    var chAcc;
    
    if(accu_tmpdata != ""){
	    chAcc = getTextToXmlDOM(accu_tmpdata);
		chWeather	= chAcc.getElementsByTagName("Location");
    }
    
	if(accu_tmpdata != "" && chWeather.length>0){
		old_wetherData = accu_tmpdata;
	}
    
}

function init_accuweather(posValue, isRefresh){
	
	if(posValue != null) acc_posValue = posValue;
	
	/* on/off check start */
	
	var contentList;
	accu_enable = true;
	if(getContentInfo()){
		contentList= getContentInfo().getElementsByTagName("Content");
	
		for(var i=0; i<contentList.length; i++){
			var content = contentList[i];
			if(getXmlData(content, "Type")=="1" && getXmlData(content, "Enable")=="0"){
				accu_enable = false;
				break;
			}
		}
		
		if(!accu_enable){
			tabConnectAccu();
			return;
		}
	}
	/* on/off check end */
	
	accuRollingCounter = 0;
	successCnt = 0;
	
	parseWeatherApiData(getAccuInfo());

	if(cityList != ""){
		loadsetSetting();
		if(nowCityID == ""){
			nowCityID = cityIDsplit[0];
			nowCitySave();
		}
		
		if(defaultCityID == ""){
		    defaultCityID = cityIDsplit[0];
		    defaultCitySave();
		}
		
		getWeather("idle", isRefresh);
		setUpdateTimeAccu();
		
		
	}else{
	    defaultCityID = "";
		nowCityID = "";
		noDataview();
	}   
}

function displayIdleAccu(rqDirection){
	
	if(unitValue == "unit_cBox"){
		document.getElementById('unit_type').setAttribute("class","cel");
	}else{
		document.getElementById('unit_type').setAttribute("class","fah");
	}
	
	if ( idleAccuObjList && idleAccuObjList.length > 0 ) { 

    
        if ( rqDirection == "next" ) { //next
        
            accuRollingCounter = ( accuRollingCounter == idleAccuObjList.length - 1 || accuRollingCounter == 9 || wakeUpAutoFlg) ? 0 : accuRollingCounter + 1;
           // if(wakeUpAutoFlg)confirm("index=="+accuRollingCounter);
        } else if ( rqDirection == "prev" ) { //prev
        
            accuRollingCounter = ( accuRollingCounter == 0 ) ? idleAccuObjList.length - 1 : accuRollingCounter - 1;
            
        } else {
            
            //if ( accuRollingCounter <= 0 || accuRollingCounter > idleAccuObjList.length - 1 ) {
                accuRollingCounter = 0; //rolling index 초기화
           // }
            
        }
	}
	
    var obj;
    obj = idleAccuObjList[ accuRollingCounter ]; //출력할 obj 추출
        
    nowCityID = obj.nowCityId;
    if ( idleAccuObjList && idleAccuObjList.length > 0 ) { 
	    for(var i = 0;i<cityIDsplit.length-1 ; i++){
	    	if(!procXmlNode.isNull(idleAccuObjList[i])){
		    	if(cityIDsplit[accuRollingCounter]==idleAccuObjList[i].nowCityId){
		    		 
		    		 obj = idleAccuObjList[i];
		    		 
		    		 break;
		    	}
	    	}
	    }
    }
    
    
    document.getElementById("con_div_1").setAttribute( "onclick", "goDailyApp( 'weather_"+accuRollingCounter+"' )" );
    
	if(obj.cityName != "" && obj.cityName != null && obj.cityName != "undefined"){
		document.getElementById("error_div_1").style.display = "none";
	}
	
	if(unitValue == "unit_cBox"){
		document.getElementById("highInfo").innerHTML = obj.hightemperature;  //섭씨 
		document.getElementById("lowInfo").innerHTML = obj.lowtemperature;
		document.getElementById("currInfo").innerHTML = obj.nowTemperature;
	}else{
		document.getElementById("highInfo").innerHTML = centigradeToFahrenheit(obj.hightemperature);  
		document.getElementById("lowInfo").innerHTML = centigradeToFahrenheit(obj.lowtemperature);
		document.getElementById("currInfo").innerHTML = centigradeToFahrenheit(obj.nowTemperature);
	}
	var convertNm = obj.cityName;
		//convertNm = "TTTTTTTTTTTTTTTTTTTTT"
	if(convertNm.length > 26) convertNm = convertNm.substring(0,23) + "...";
	document.getElementById("idleCityName").innerHTML = convertNm;
	document.getElementById("idleWeather").innerHTML = "<img src='images/weather/"+getIdleImgName(obj.weathericon, obj.time)+"'>";
	showUpdateTime(obj.time);
	showLayer("idleUpdateTime");
	
	
	
	hideLayer("message_div_"+acc_posValue);
	wakeUpAutoFlg=false;
}

function acc_idleUpdate(){
	if(nowCityID != ""){
	    document.getElementById('acc_idleRefreshImg').src = "images/btn_refresh_on.png";
        setTimeout(
		  function(){document.getElementById('acc_idleRefreshImg').src = "images/btn_refresh_off.png";lastTimeUpdate('idleupdate');}
	    ,300);
	}
}

//선택된 도시 추가 저장하기
function saveCity(){
	try {
	//	setCacheObject(cityList, "cityList");
	//	setCacheObject(cityList_ID, "cityList_ID");
	} catch (e) {}
}

function setTimeArrowNext(){
    try{
        if(citysplit.length <= 2){
            return;
        }
        document.getElementById('accu_idleRightBTImg').src = "images/btn_next_on.png";
		setTimeout(
		  function(){document.getElementById('accu_idleRightBTImg').src = "images/btn_next_off.png";cityChangeNext();},300);
	} catch (e) {
	}
}

function setTimeArrowPrev(){
    try{
        if(citysplit.length <= 2){
            return;
        }
        document.getElementById('accu_idleLeftBTImg').src = "images/btn_prev_on.png";
		setTimeout(
		  function(){document.getElementById('accu_idleLeftBTImg').src = "images/btn_prev_off.png";cityChangePre();},300);
	} catch (e) {
	}
}

var tmpAccuItemList = null; 
	
// 날씨 데이터 가져오기
function getWeather(page, isRefresh){

	var wdata = getCacheObject("wetherData");
	

    if(document.getElementById("con_div_1").style.display == "none"){
        document.getElementById("error_div_1").style.display = "none";
        
        document.getElementById("message_div_1").style.display = "block";
        document.getElementById("message_div_1").innerHTML="<table><tr><td>"+GetMessage("Loading...")+"</td></tr></table>";        
    }
    
	// update 및 새로운 도시 날씨 데이터 가져오기
	if(wdata == null) wdata = "";

	// request가 필요한지 여부 체크
	var wetherXml = getTextToXmlDOM(wdata);	// 날씨데이터를가져와 DOM 객체로 만듭니다.
	tmpAccuItemList = wetherXml.getElementsByTagName("Weather");
	
	var savedCityList_ID ="";
	for ( var i=0; i<tmpAccuItemList.length; i++ ) {
			//cityList += getXmlData(savedCityList[i],"Name")+",";
			savedCityList_ID += getXmlData(tmpAccuItemList[i],"Location")+",";
	}
	savedCityList_ID = savedCityList_ID.split(",");
	//alert(savedCityList_ID.length+"="+cityIDsplit.length);
	
	if(wdata == "" && cityIDsplit != null || savedCityList_ID.length!=cityIDsplit.length){
		needAccuRequest = true;
	}else if(cityIDsplit != null && tmpAccuItemList != null){
		for(var i = 0;i<cityIDsplit.length-1 ; i++){
			//confirm(cityIDsplit[i]+"&&"+getXmlData(tmpAccuItemList[i],"Location"));
			//for(var j = 0;j<cityIDsplit.length-1 ; j++){
				if(savedCityList_ID.indexOf(cityIDsplit[i])>= 0){
					needAccuRequest = false;
				}else{
					needAccuRequest = true;
					break;
				}
				/*if( cityIDsplit[i] == getXmlData(tmpAccuItemList[i],"Location") ){
					needAccuRequest = false;
				}else{
					needAccuRequest = true;
					break;
				}*/
			//}	
		}
	}else{
		needAccuRequest = false;
	}
	
	if(isRefresh == "Y" || needAccuRequest){

		wetherData = wdata;
		callbackCount = 0;
		comNum = 0;

		comNum++;
		
		testSaveXmlarr = null;
		testSaveXmlarr = new Array();
		
		now_retryCityID = cityList_ID;
		
		now_req_cityId = cityIDsplit[ 0 ];
		//confirm("acc request!!");
		var url = APIs.loadWeather+cityIDsplit[ 0 ]+"&metric=1&refreshVal="+(new Date()).getTime();
		
		if(retryFlag && successObject[cityIDsplit[ 0 ]] && retryCityID.indexOf(cityIDsplit[ 0 ]) < 0){
			/*
			if(confirm("retryPass:"+cityIDsplit[ 0 ])){
				callbackmakeWdataXml(successObject[cityIDsplit[ 0 ]]);
			}*/
			callbackmakeWdataXml(successObject[cityIDsplit[ 0 ]]);
		}else{
			hideLayer("error_div_"+acc_posValue);
			xmlWeatherReq = getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml);
		}	
	}else{
		backupCityID = "";
		wetherData = "";
		wetherData = wdata;
		refreshUIScreen();
		accu_goAutoScroll();
	}
}

//가져온 날씨 데이터중 필요한 부분만 xml 로 저장한다.
function callbackmakeWdataXml(weatherResult)
{
	try
	{	
		if(weatherResult != null){
			if(weatherResult.status == "ok"){
				var _city = getXmlData(weatherResult.xmldom,"city");
				
				if(_city.length > 0){
					var _lat = getXmlData(weatherResult.xmldom,"lat");
					var _temperature =  getXmlData(weatherResult.xmldom,"temperature");
					var _weathertext = getXmlData(weatherResult.xmldom,"weathertext");
					var _time = getXmlData(weatherResult.xmldom,"time");
					/*** 0407 수정***/
					var _obsDaylight = getXmlData(weatherResult.xmldom,"obsDaylight");
					
					/*** 0407 수정 End***/
					if(_weathertext == "Lgt.snow/fog"){
						_weathertext = "Light snow/fog";
					}
					var _weathericon = getXmlData(weatherResult.xmldom,"weathericon");
					var _day = weatherResult.xmldom.getElementsByTagName("day");
					
					var tmpXml_header = "<Accuweather><WeatherInfo><Weather>";
					var tmpXml = "";
					
					tmpXml += "<Name>"+_city+"</Name>";
					tmpXml += "<Location>"+now_req_cityId+"</Location>";
					tmpXml += "<CurrTemperature>"+_temperature+"</CurrTemperature>";
					tmpXml += "<Icon>"+_weathericon+"</Icon>";
					if(_obsDaylight=="1"){
						tmpXml += "<HighTemperature>"+getXmlData(_day.item(0).getElementsByTagName("daytime")[0],"hightemperature")+"</HighTemperature>";
						tmpXml += "<LowTemperature>"+getXmlData(_day.item(0).getElementsByTagName("daytime")[0],"lowtemperature")+"</LowTemperature>";
					}else{
						tmpXml += "<HighTemperature>"+getXmlData(_day.item(0).getElementsByTagName("nighttime")[0],"hightemperature")+"</HighTemperature>";
						tmpXml += "<LowTemperature>"+getXmlData(_day.item(0).getElementsByTagName("nighttime")[0],"lowtemperature")+"</LowTemperature>";
					}
					tmpXml += "<State>"+_weathertext+"</State>";
					tmpXml += "<LastUpdateTick>"+getNowTimestamp()+"</LastUpdateTick>";
					tmpXml += "<obsdate>"+getXmlData(_day.item(0),"obsdate")+"</obsdate>";
					tmpXml += "<daycode>"+getXmlData(_day.item(0),"daycode")+"</daycode>";
					tmpXml += "<obsdate1>"+getXmlData(_day.item(1),"obsdate")+"</obsdate1>";
					tmpXml += "<obsdate2>"+getXmlData(_day.item(2),"obsdate")+"</obsdate2>";
					tmpXml += "<obsdate3>"+getXmlData(_day.item(3),"obsdate")+"</obsdate3>";
					if(_obsDaylight=="1"){  //1:day , 0:night
					
						tmpXml += "<WeatherIcon1>"+getXmlData(_day.item(1).getElementsByTagName("daytime")[0],"weathericon")+"</WeatherIcon1>";
						tmpXml += "<WeatherIcon2>"+getXmlData(_day.item(2).getElementsByTagName("daytime")[0],"weathericon")+"</WeatherIcon2>";
						tmpXml += "<WeatherIcon3>"+getXmlData(_day.item(3).getElementsByTagName("daytime")[0],"weathericon")+"</WeatherIcon3>";
						tmpXml += "<hightemperature1>"+getXmlData(_day.item(1).getElementsByTagName("daytime")[0],"hightemperature")+"</hightemperature1>";
						tmpXml += "<hightemperature2>"+getXmlData(_day.item(2).getElementsByTagName("daytime")[0],"hightemperature")+"</hightemperature2>";
						tmpXml += "<hightemperature3>"+getXmlData(_day.item(3).getElementsByTagName("daytime")[0],"hightemperature")+"</hightemperature3>";
						tmpXml += "<lowtemperature1>"+getXmlData(_day.item(1).getElementsByTagName("daytime")[0],"lowtemperature")+"</lowtemperature1>";
						tmpXml += "<lowtemperature2>"+getXmlData(_day.item(2).getElementsByTagName("daytime")[0],"lowtemperature")+"</lowtemperature2>";
						tmpXml += "<lowtemperature3>"+getXmlData(_day.item(3).getElementsByTagName("daytime")[0],"lowtemperature")+"</lowtemperature3>";
					}else{
						tmpXml += "<WeatherIcon1>"+getXmlData(_day.item(1).getElementsByTagName("nighttime")[0],"weathericon")+"</WeatherIcon1>";
						tmpXml += "<WeatherIcon2>"+getXmlData(_day.item(2).getElementsByTagName("nighttime")[0],"weathericon")+"</WeatherIcon2>";
						tmpXml += "<WeatherIcon3>"+getXmlData(_day.item(3).getElementsByTagName("nighttime")[0],"weathericon")+"</WeatherIcon3>";
						tmpXml += "<hightemperature1>"+getXmlData(_day.item(1).getElementsByTagName("nighttime")[0],"hightemperature")+"</hightemperature1>";
						tmpXml += "<hightemperature2>"+getXmlData(_day.item(2).getElementsByTagName("nighttime")[0],"hightemperature")+"</hightemperature2>";
						tmpXml += "<hightemperature3>"+getXmlData(_day.item(3).getElementsByTagName("nighttime")[0],"hightemperature")+"</hightemperature3>";
						tmpXml += "<lowtemperature1>"+getXmlData(_day.item(1).getElementsByTagName("nighttime")[0],"lowtemperature")+"</lowtemperature1>";
						tmpXml += "<lowtemperature2>"+getXmlData(_day.item(2).getElementsByTagName("nighttime")[0],"lowtemperature")+"</lowtemperature2>";
						tmpXml += "<lowtemperature3>"+getXmlData(_day.item(3).getElementsByTagName("nighttime")[0],"lowtemperature")+"</lowtemperature3>";
					}
					
					testSaveXmlarr[callbackCount] = tmpXml;
					
					callbackCount++;
					
					tmpXml = tmpXml_header + tmpXml;
					
					tmpXml += "</Weather></WeatherInfo></Accuweather>";
					
					successObject[cityIDsplit[0]] = weatherResult;
					successCnt++;
					now_retryCityID = now_retryCityID.replace(now_req_cityId, "");
					
					if(cityIDsplit.length-1 > 1){
						if(dailys.isRunningBackStop)return;
						
						dailys.isRunningBack = true;
						comNum++;
						now_req_cityId = cityIDsplit[ 1 ];
						//confirm(comNum+","+cityIDsplit.length+","+now_req_cityId);
						//confirm("acc request2!!");
						var url = APIs.loadWeather+cityIDsplit[ 1 ]+"&metric=1&refreshVal="+(new Date()).getTime();
	
						if(retryFlag && successObject[cityIDsplit[ 1 ]] && retryCityID.indexOf(cityIDsplit[ 1 ]) < 0){
							/*
							if(confirm("retryPass : "+cityIDsplit[ 1 ])){
								callbackmakeWdataXml_back(successObject[cityIDsplit[ 1 ]]);
							}
							*/
							callbackmakeWdataXml_back(successObject[cityIDsplit[ 1 ]]);
						}else{
							/*
							if(retryFlag){
								if(confirm("retryRequest : "+cityIDsplit[ 1 ])){
									getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
								}
							}else{
								getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
							}*/
							getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
						}
					}else{
						retryFlag = false;
						dailys.isRunningBack = false;
						wetherData = tmpXml;
						saveWetherData();
					}
					
							
				}else{
					tmpXml = "error";
				}
		
				onWeather(tmpXml);
					
			}else{
				tmpXml = "error";
				onWeather(tmpXml);
			}
		}else{
			// 네트워크 에러처리(기존데이터 있으면 대체 없으면 패스)
			var chAcc 	= getTextToXmlDOM(old_wetherData);
			
			var old_itemList = chAcc.getElementsByTagName("Weather");
			if(old_wetherData != "" && old_itemList.length > 0){
				for(var k=0; k<old_itemList.length; k++){
					//writeFileData("missingcity.log", "\n"+k+"====="+now_req_cityId+"<Compare>"+getXmlData(old_itemList[k],"Location")+"\n");
					if(now_req_cityId == getXmlData(old_itemList[k],"Location")){
						
						tmpXml += "<Name>"+getXmlData(old_itemList[k],"Name")+"</Name>";
						tmpXml += "<Location>"+getXmlData(old_itemList[k],"Location")+"</Location>";
						tmpXml += "<CurrTemperature>"+getXmlData(old_itemList[k],"CurrTemperature")+"</CurrTemperature>";
						tmpXml += "<Icon>"+getXmlData(old_itemList[k],"Icon")+"</Icon>";
						tmpXml += "<HighTemperature>"+getXmlData(old_itemList[k],"HighTemperature")+"</HighTemperature>";
						tmpXml += "<LowTemperature>"+getXmlData(old_itemList[k],"LowTemperature")+"</LowTemperature>";
						tmpXml += "<State>"+getXmlData(old_itemList[k],"State")+"</State>";
						tmpXml += "<LastUpdateTick>"+getXmlData(old_itemList[k],"LastUpdateTick")+"</LastUpdateTick>";
						tmpXml += "<obsdate>"+getXmlData(old_itemList[k],"obsdate")+"</obsdate>";
						tmpXml += "<daycode>"+getXmlData(old_itemList[k],"daycode")+"</daycode>";
						tmpXml += "<obsdate1>"+getXmlData(old_itemList[k],"obsdate1")+"</obsdate1>";
						tmpXml += "<obsdate2>"+getXmlData(old_itemList[k],"obsdate2")+"</obsdate2>";
						tmpXml += "<obsdate3>"+getXmlData(old_itemList[k],"obsdate3")+"</obsdate3>";
						tmpXml += "<WeatherIcon1>"+getXmlData(old_itemList[k],"WeatherIcon1")+"</WeatherIcon1>";
						tmpXml += "<WeatherIcon2>"+getXmlData(old_itemList[k],"WeatherIcon2")+"</WeatherIcon2>";
						tmpXml += "<WeatherIcon3>"+getXmlData(old_itemList[k],"WeatherIcon3")+"</WeatherIcon3>";
						tmpXml += "<hightemperature1>"+getXmlData(old_itemList[k],"hightemperature1")+"</hightemperature1>";
						tmpXml += "<hightemperature2>"+getXmlData(old_itemList[k],"hightemperature2")+"</hightemperature2>";
						tmpXml += "<hightemperature3>"+getXmlData(old_itemList[k],"hightemperature3")+"</hightemperature3>";
						tmpXml += "<lowtemperature1>"+getXmlData(old_itemList[k],"lowtemperature1")+"</lowtemperature1>";
						tmpXml += "<lowtemperature2>"+getXmlData(old_itemList[k],"lowtemperature2")+"</lowtemperature2>";
						tmpXml += "<lowtemperature3>"+getXmlData(old_itemList[k],"lowtemperature3")+"</lowtemperature3>";
						
						testSaveXmlarr[callbackCount] = tmpXml;
						//writeFileData("missingcity.log", "\n"+k+"====="+tmpXml+"\n");
						callbackCount++;
					}
				}
				
			}
			
			if(cityIDsplit.length-1 > comNum){
				if(dailys.isRunningBackStop)return;
				
				comNum++;
				now_req_cityId = cityIDsplit[ 1 ];
				
				var url = APIs.loadWeather+cityIDsplit[ 1 ]+"&metric=1&refreshVal="+(new Date()).getTime();
				
				if(retryFlag && successObject[cityIDsplit[ 1 ]] && retryCityID.indexOf(cityIDsplit[ 1 ]) < 0){
					/*
					if(confirm("retryPass : "+cityIDsplit[ 1 ])){
						callbackmakeWdataXml_back(successObject[cityIDsplit[ 1 ]]);
					}*/
					callbackmakeWdataXml_back(successObject[cityIDsplit[ comNum-1 ]]);
				}else{
					/*
					if(retryFlag){
						if(confirm("retryRequest : "+cityIDsplit[ 1 ])){
							getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
						}
					}else{
						getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
					}*/
					getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
				}
			}else{
				var totalXml = endBackFeed();
				
				retryFlag = false;
				
				wetherData = totalXml;
				saveWetherData();
				refreshUIScreen();
				accu_goAutoScroll();
				
				dailys.isRunningBack = false;
				
				/***0422  ***/
				var a = new Date();
				if(cityIDsplit.length-1>successCnt){
					document.getElementById("accMsg").innerHTML = GetMessage("Network connection error.")+"<br/>"+successCnt+"/"+(cityIDsplit.length-1);
					showRefreshOrNetworkError('accnetworkerror');
					setTimeout( function() { hideRefreshOrNetworkError( "accnetworkerror" ); }, 3000 ); 
					writeFileData("missingcity.log", " Net error "+a.getHours()+" : "+a.getMinutes()+" : "+a.getSeconds()+" : "+a.getMilliseconds() + "[Success City]" +"<br/>"+successCnt+"[Total City]" +(cityIDsplit.length-1) +"\n"); 
				}else{
					writeFileData("missingcity.log", " Success "+a.getHours()+" : "+a.getMinutes()+" : "+a.getSeconds()+" : "+a.getMilliseconds() + "[Success City]" +"<br/>"+successCnt+"[Total City]" +(cityIDsplit.length-1) +"\n"); 
				}
				
				retryCityID = now_retryCityID;
			}
		}
	}
	catch(e){
		//confirm(e);
		tmpXml = "error";
		onWeather(tmpXml);
	}
}

//가져온 날씨 데이터중 필요한 부분만 xml 로 저장한다.
function callbackmakeWdataXml_back(weatherResult)
{
	try
	{	
		if(weatherResult != null){
			if(weatherResult.status == "ok"){
				var _city = getXmlData(weatherResult.xmldom,"city");
				
				if(_city.length > 0){
					var _lat = getXmlData(weatherResult.xmldom,"lat");
					var _temperature =  getXmlData(weatherResult.xmldom,"temperature");
					var _weathertext = getXmlData(weatherResult.xmldom,"weathertext");
					var _time = getXmlData(weatherResult.xmldom,"time");
					
					/*** 0407 수정***/
					var _obsDaylight = getXmlData(weatherResult.xmldom,"obsDaylight");
					
					/*** 0407 수정 End***/
					if(_weathertext == "Lgt.snow/fog"){
						_weathertext = "Light snow/fog";
					}
					var _weathericon = getXmlData(weatherResult.xmldom,"weathericon");
					var _day = weatherResult.xmldom.getElementsByTagName("day");
					
					var tmpXml_header = "<Accuweather><WeatherInfo><Weather>";
					var tmpXml = "";
					
					tmpXml += "<Name>"+_city+"</Name>";
					tmpXml += "<Location>"+now_req_cityId+"</Location>";
					tmpXml += "<CurrTemperature>"+_temperature+"</CurrTemperature>";
					tmpXml += "<Icon>"+_weathericon+"</Icon>";
					if(_obsDaylight=="1"){ 
						tmpXml += "<HighTemperature>"+getXmlData(_day.item(0).getElementsByTagName("daytime")[0],"hightemperature")+"</HighTemperature>";
						tmpXml += "<LowTemperature>"+getXmlData(_day.item(0).getElementsByTagName("daytime")[0],"lowtemperature")+"</LowTemperature>";
					}else{
						tmpXml += "<HighTemperature>"+getXmlData(_day.item(0).getElementsByTagName("nighttime")[0],"hightemperature")+"</HighTemperature>";
						tmpXml += "<LowTemperature>"+getXmlData(_day.item(0).getElementsByTagName("nighttime")[0],"lowtemperature")+"</LowTemperature>";
					}
					tmpXml += "<State>"+_weathertext+"</State>";
					tmpXml += "<LastUpdateTick>"+getNowTimestamp()+"</LastUpdateTick>";
					tmpXml += "<obsdate>"+getXmlData(_day.item(0),"obsdate")+"</obsdate>";
					tmpXml += "<daycode>"+getXmlData(_day.item(0),"daycode")+"</daycode>";
					tmpXml += "<obsdate1>"+getXmlData(_day.item(1),"obsdate")+"</obsdate1>";
					tmpXml += "<obsdate2>"+getXmlData(_day.item(2),"obsdate")+"</obsdate2>";
					tmpXml += "<obsdate3>"+getXmlData(_day.item(3),"obsdate")+"</obsdate3>";
					if(_obsDaylight=="1"){  //1:day , 0:night
						tmpXml += "<WeatherIcon1>"+getXmlData(_day.item(1).getElementsByTagName("daytime")[0],"weathericon")+"</WeatherIcon1>";
						tmpXml += "<WeatherIcon2>"+getXmlData(_day.item(2).getElementsByTagName("daytime")[0],"weathericon")+"</WeatherIcon2>";
						tmpXml += "<WeatherIcon3>"+getXmlData(_day.item(3).getElementsByTagName("daytime")[0],"weathericon")+"</WeatherIcon3>";
						tmpXml += "<hightemperature1>"+getXmlData(_day.item(1).getElementsByTagName("daytime")[0],"hightemperature")+"</hightemperature1>";
						tmpXml += "<hightemperature2>"+getXmlData(_day.item(2).getElementsByTagName("daytime")[0],"hightemperature")+"</hightemperature2>";
						tmpXml += "<hightemperature3>"+getXmlData(_day.item(3).getElementsByTagName("daytime")[0],"hightemperature")+"</hightemperature3>";
						tmpXml += "<lowtemperature1>"+getXmlData(_day.item(1).getElementsByTagName("daytime")[0],"lowtemperature")+"</lowtemperature1>";
						tmpXml += "<lowtemperature2>"+getXmlData(_day.item(2).getElementsByTagName("daytime")[0],"lowtemperature")+"</lowtemperature2>";
						tmpXml += "<lowtemperature3>"+getXmlData(_day.item(3).getElementsByTagName("daytime")[0],"lowtemperature")+"</lowtemperature3>";
					}else{
						tmpXml += "<WeatherIcon1>"+getXmlData(_day.item(1).getElementsByTagName("nighttime")[0],"weathericon")+"</WeatherIcon1>";
						tmpXml += "<WeatherIcon2>"+getXmlData(_day.item(2).getElementsByTagName("nighttime")[0],"weathericon")+"</WeatherIcon2>";
						tmpXml += "<WeatherIcon3>"+getXmlData(_day.item(3).getElementsByTagName("nighttime")[0],"weathericon")+"</WeatherIcon3>";
						tmpXml += "<hightemperature1>"+getXmlData(_day.item(1).getElementsByTagName("nighttime")[0],"hightemperature")+"</hightemperature1>";
						tmpXml += "<hightemperature2>"+getXmlData(_day.item(2).getElementsByTagName("nighttime")[0],"hightemperature")+"</hightemperature2>";
						tmpXml += "<hightemperature3>"+getXmlData(_day.item(3).getElementsByTagName("nighttime")[0],"hightemperature")+"</hightemperature3>";
						tmpXml += "<lowtemperature1>"+getXmlData(_day.item(1).getElementsByTagName("nighttime")[0],"lowtemperature")+"</lowtemperature1>";
						tmpXml += "<lowtemperature2>"+getXmlData(_day.item(2).getElementsByTagName("nighttime")[0],"lowtemperature")+"</lowtemperature2>";
						tmpXml += "<lowtemperature3>"+getXmlData(_day.item(3).getElementsByTagName("nighttime")[0],"lowtemperature")+"</lowtemperature3>";
					}
					
					testSaveXmlarr[callbackCount] = tmpXml;
					
					callbackCount++;
					
					successObject[now_req_cityId] = weatherResult;
					successCnt++;
					now_retryCityID = now_retryCityID.replace(now_req_cityId, "");
					
					if(cityIDsplit.length-1 > comNum){
						if(dailys.isRunningBackStop)return;

						comNum++;
						now_req_cityId = cityIDsplit[ comNum-1 ];
						//confirm("acc_back : "+now_req_cityId);
						var url = APIs.loadWeather+cityIDsplit[ comNum-1 ]+"&metric=1&refreshVal="+(new Date()).getTime();
						
						if(retryFlag && successObject[cityIDsplit[ comNum-1 ]] && retryCityID.indexOf(cityIDsplit[ comNum-1 ]) < 0){
							/*
							if(confirm("retryPass : "+cityIDsplit[ comNum-1 ])){
								callbackmakeWdataXml_back(successObject[cityIDsplit[ comNum-1 ]]);
							}*/
							callbackmakeWdataXml_back(successObject[cityIDsplit[ comNum-1 ]]);
						}else{
							/*
							if(retryFlag){
								if(confirm("retryRequest : "+cityIDsplit[ comNum-1 ])){
									getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
								}
							}else{
								getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
							}
							*/
							getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
						}
					}else{
						var totalXml = endBackFeed();
						
						retryFlag = false;
						
						wetherData = totalXml;
						saveWetherData();
						refreshUIScreen();
						accu_goAutoScroll();
						
						dailys.isRunningBack = false;
						
						/***0422  ***/
						var a = new Date();
						if(cityIDsplit.length-1>successCnt){
							document.getElementById("accMsg").innerHTML = GetMessage("Network connection error.")+"<br/>"+successCnt+"/"+(cityIDsplit.length-1);
							showRefreshOrNetworkError('accnetworkerror');
							 setTimeout( function() { hideRefreshOrNetworkError( "accnetworkerror" ); }, 3000 ); 
							writeFileData("missingcity.log", " Net error "+a.getHours()+" : "+a.getMinutes()+" : "+a.getSeconds()+" : "+a.getMilliseconds() + "[Success City]" +"<br/>"+successCnt+"[Total City]" +(cityIDsplit.length-1) +"\n"); 
						}else{
							writeFileData("missingcity.log", " Success "+a.getHours()+" : "+a.getMinutes()+" : "+a.getSeconds()+" : "+a.getMilliseconds() + "[Success City]" +"<br/>"+successCnt+"[Total City]" +(cityIDsplit.length-1) +"\n"); 
						}
						
						retryCityID = now_retryCityID;
					}
							
				}else{
					tmpXml = "error";
					callbackmakeWdataXml_back(null);
				}
		
			}else{
				tmpXml = "error";
				callbackmakeWdataXml_back(null);
			}
			
		}else{
			// 네트워크 에러처리(기존데이터 있으면 대체 없으면 패스)
			
			var chAcc 	= getTextToXmlDOM(old_wetherData);
			
			var old_itemList = chAcc.getElementsByTagName("Weather");
			if(old_wetherData != "" && old_itemList.length > 0){
				for(var k=0; k<old_itemList.length; k++){
					//writeFileData("missingcity.log", "\n"+k+"====="+now_req_cityId+"<Compare>"+getXmlData(old_itemList[k],"Location")+"\n");
					if(now_req_cityId == getXmlData(old_itemList[k],"Location")){
						
						tmpXml += "<Name>"+getXmlData(old_itemList[k],"Name")+"</Name>";
						tmpXml += "<Location>"+getXmlData(old_itemList[k],"Location")+"</Location>";
						tmpXml += "<CurrTemperature>"+getXmlData(old_itemList[k],"CurrTemperature")+"</CurrTemperature>";
						tmpXml += "<Icon>"+getXmlData(old_itemList[k],"Icon")+"</Icon>";
						tmpXml += "<HighTemperature>"+getXmlData(old_itemList[k],"HighTemperature")+"</HighTemperature>";
						tmpXml += "<LowTemperature>"+getXmlData(old_itemList[k],"LowTemperature")+"</LowTemperature>";
						tmpXml += "<State>"+getXmlData(old_itemList[k],"State")+"</State>";
						tmpXml += "<LastUpdateTick>"+getXmlData(old_itemList[k],"LastUpdateTick")+"</LastUpdateTick>";
						tmpXml += "<obsdate>"+getXmlData(old_itemList[k],"obsdate")+"</obsdate>";
						tmpXml += "<daycode>"+getXmlData(old_itemList[k],"daycode")+"</daycode>";
						tmpXml += "<obsdate1>"+getXmlData(old_itemList[k],"obsdate1")+"</obsdate1>";
						tmpXml += "<obsdate2>"+getXmlData(old_itemList[k],"obsdate2")+"</obsdate2>";
						tmpXml += "<obsdate3>"+getXmlData(old_itemList[k],"obsdate3")+"</obsdate3>";
						tmpXml += "<WeatherIcon1>"+getXmlData(old_itemList[k],"WeatherIcon1")+"</WeatherIcon1>";
						tmpXml += "<WeatherIcon2>"+getXmlData(old_itemList[k],"WeatherIcon2")+"</WeatherIcon2>";
						tmpXml += "<WeatherIcon3>"+getXmlData(old_itemList[k],"WeatherIcon3")+"</WeatherIcon3>";
						tmpXml += "<hightemperature1>"+getXmlData(old_itemList[k],"hightemperature1")+"</hightemperature1>";
						tmpXml += "<hightemperature2>"+getXmlData(old_itemList[k],"hightemperature2")+"</hightemperature2>";
						tmpXml += "<hightemperature3>"+getXmlData(old_itemList[k],"hightemperature3")+"</hightemperature3>";
						tmpXml += "<lowtemperature1>"+getXmlData(old_itemList[k],"lowtemperature1")+"</lowtemperature1>";
						tmpXml += "<lowtemperature2>"+getXmlData(old_itemList[k],"lowtemperature2")+"</lowtemperature2>";
						tmpXml += "<lowtemperature3>"+getXmlData(old_itemList[k],"lowtemperature3")+"</lowtemperature3>";
						
						testSaveXmlarr[callbackCount] = tmpXml;
						//writeFileData("missingcity.log", "\n"+k+"====="+tmpXml+"\n");
						callbackCount++;
					}
				}
				
			}
			
			
			if(cityIDsplit.length-1 > comNum){
				if(dailys.isRunningBackStop)return;
				
				comNum++;
				now_req_cityId = cityIDsplit[ comNum-1 ];
				
				var url = APIs.loadWeather+cityIDsplit[ comNum-1 ]+"&metric=1&refreshVal="+(new Date()).getTime();
				
				if(retryFlag && successObject[cityIDsplit[ comNum-1 ]] && retryCityID.indexOf(cityIDsplit[ comNum-1 ]) < 0){
					/*
					if(confirm("retryPass : "+cityIDsplit[ comNum-1 ])){
						callbackmakeWdataXml_back(successObject[cityIDsplit[ comNum-1 ]]);
					}*/
					callbackmakeWdataXml_back(successObject[cityIDsplit[ comNum-1 ]]);
				}else{
					/*
					if(retryFlag){
						if(confirm("retryRequest : "+cityIDsplit[ comNum-1 ])){
							getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
						}
					}else{
						getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
					}*/
					getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
				}
			}else{
				var totalXml = endBackFeed();
				
				retryFlag = false;
				
				wetherData = totalXml;
				saveWetherData();
				refreshUIScreen();
				accu_goAutoScroll();
				
				dailys.isRunningBack = false;
				
				/***0422  ***/
				var a = new Date();
				if(cityIDsplit.length-1>successCnt){
					document.getElementById("accMsg").innerHTML = GetMessage("Network connection error.")+"<br/>"+successCnt+"/"+(cityIDsplit.length-1);
					showRefreshOrNetworkError('accnetworkerror');
					 setTimeout( function() { hideRefreshOrNetworkError( "accnetworkerror" ); }, 3000 ); 
					writeFileData("missingcity.log", " Net error "+a.getHours()+" : "+a.getMinutes()+" : "+a.getSeconds()+" : "+a.getMilliseconds() + "[Success City]" +"<br/>"+successCnt+"[Total City]" +(cityIDsplit.length-1) +"\n"); 
				}else{
					writeFileData("missingcity.log", " Success "+a.getHours()+" : "+a.getMinutes()+" : "+a.getSeconds()+" : "+a.getMilliseconds() + "[Success City]" +"<br/>"+successCnt+"[Total City]" +(cityIDsplit.length-1) +"\n"); 
				}
				
				retryCityID = now_retryCityID;
			}
		}
	}
	catch(e){
			if(cityIDsplit.length-1 > comNum){
				if(dailys.isRunningBackStop)return;
				
				comNum++;
				now_req_cityId = cityIDsplit[ comNum-1 ];
				
				var url = APIs.loadWeather+cityIDsplit[ comNum-1 ]+"&metric=1&refreshVal="+(new Date()).getTime();
				
				if(retryFlag && successObject[cityIDsplit[ comNum-1 ]] && retryCityID.indexOf(cityIDsplit[ comNum-1 ]) < 0){
					/*
					if(confirm("retryPass : "+cityIDsplit[ comNum-1 ])){
						callbackmakeWdataXml_back(successObject[cityIDsplit[ comNum-1 ]]);
					}*/
					callbackmakeWdataXml_back(successObject[cityIDsplit[ comNum-1 ]]);
				}else{
					/*
					if(retryFlag){
						if(confirm("retryRequest : "+cityIDsplit[ comNum-1 ])){
							getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
						}
					}else{
						getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
					}*/
					
					getXMLHTTPRequest(acc_posValue, url, callbackmakeWdataXml_back, "OFF");
				}
			}else{
				var totalXml = endBackFeed();
				
				retryFlag = false;
				
				wetherData = totalXml;
				saveWetherData();
				refreshUIScreen();
				accu_goAutoScroll();
				
				dailys.isRunningBack = false;
				
				/***0422  ***/
				var a = new Date();
				if(cityIDsplit.length-1>successCnt){
					document.getElementById("accMsg").innerHTML = GetMessage("Network connection error.")+"<br/>"+successCnt+"/"+(cityIDsplit.length-1);
					showRefreshOrNetworkError('accnetworkerror');
					 setTimeout( function() { hideRefreshOrNetworkError( "accnetworkerror" ); }, 3000 ); 
					writeFileData("missingcity.log", " Net error "+a.getHours()+" : "+a.getMinutes()+" : "+a.getSeconds()+" : "+a.getMilliseconds() + "[Success City]" +"<br/>"+successCnt+"[Total City]" +(cityIDsplit.length-1) +"\n"); 
				}else{
					writeFileData("missingcity.log", " Success "+a.getHours()+" : "+a.getMinutes()+" : "+a.getSeconds()+" : "+a.getMilliseconds() + "[Success City]" +"<br/>"+successCnt+"[Total City]" +(cityIDsplit.length-1) +"\n"); 
				}
				
				retryCityID = now_retryCityID;
			}
	}
}


function endBackFeed(){
	var totalXml = "<Accuweather><WeatherInfo>";
	
	for(var j=0; j<testSaveXmlarr.length; j++){
		//writeFileData("missingcity.log", "== "+j+"$$$$$"+testSaveXmlarr[j]);
		totalXml += "<Weather>";
		totalXml += testSaveXmlarr[j];
		totalXml += "</Weather>";
	}

	totalXml += "</WeatherInfo></Accuweather>";
	
	return totalXml;
}


//가져온 날씨 데이터 검증
function onWeather(tmpXml)
{
	setCacheObject(new Date().toUTCString(), "acc_lastUpdateTime");
	setUpdateTimeAccu();
	
	// 날씨 데이터 error 났을때
	if(tmpXml == "error"){ 
		noDataweather();
		return;
		
	}
	// 날씨 데이터 이상없으면 화면 뿌려지기
	newData = null;

	hideLayer("message_div_"+acc_posValue);
	hideLayer("error_div_"+acc_posValue);
	showWeatherMain(tmpXml);
}

// 로드된 데이터 obj 정리
function refreshUIScreen(){
	try {
		var wetherXml = getTextToXmlDOM(wetherData);	// 날씨데이터를가져와 DOM 객체로 만듭니다.

		//Display 단에 보내줄 오브젝트 생성

        var itemList = wetherXml.getElementsByTagName("Weather");

		//abc = getXmlData(wetherXml,"Weather");
        idleAccuObjList = null;
        idleAccuObjList = new Array();
		
		for(var i=0 ; i < itemList.length ; i++){
			var _tempObj = new Object;
			_tempObj.weathericon = getXmlData(itemList[i],"Icon");  //날씨에 대한 이미지 번호
			_tempObj.cityName = getXmlData(itemList[i],"Name");  //도시 이름
			_tempObj.weathertext = getXmlData(itemList[i],"State");  //날씨정보 텍스트
			_tempObj.lowtemperature = getXmlData(itemList[i],"LowTemperature");  //현재의 최저 온도
			_tempObj.hightemperature = getXmlData(itemList[i],"HighTemperature");  //현재의 최고 온도
			_tempObj.nowTemperature = getXmlData(itemList[i],"CurrTemperature");  //현재 온도
			_tempObj.time = time_stamp2Date(getXmlData(itemList[i],"LastUpdateTick"));
			_tempObj.nowCityId = getXmlData(itemList[i],"Location");
            idleAccuObjList.push(_tempObj);
		//writeFileData("missingcity.log", "== "+_tempObj.cityName);    	
		}
		hideLayer("message_div_"+acc_posValue);
		showLayer("con_div_"+acc_posValue);
		displayIdleAccu();
		hideRefresh();
		//accu_goAutoScroll();

		saveCity();
		newData = null;

	} catch (e) {
		//alert(e);
		tmpXml = "error"; //03.08
		onWeather(tmpXml);
		hideRefresh();
	}
}

function nowCitySave(){
	//setCacheObject(nowCityID,"nowCity");
}

function defaultCitySave(){
	//setCacheObject(defaultCityID,"defaultCity");
}

// 왼쪽 화살표 클릭
function cityChangePre(){
    
    if(citysplit.length < 1){
        return;
    }
    
	backupCityID = nowCityID;
	var city_quantity = cityIDsplit.length -1;
	
	var i = 0;
	for(i; i < city_quantity; i++){
		if(nowCityID == cityIDsplit[i]) {
			break;
		}
	}

	if(i != 0) {
		nowCityID = cityIDsplit[i-1];
	}
	else {
		nowCityID = cityIDsplit[city_quantity-1];
	}
	
	nowCitySave();
	
	if(g_timerUpdateSwitch)
	{
        clearTimeout(g_timerUpdateSwitch);
        g_timerUpdateSwitch = null;
	}
	
	getWeather();
}

// 오른쪽 화살표 클릭
function cityChangeNext() {
    
    if(citysplit.length < 1){
        return;
    }
    
	backupCityID = nowCityID;
	var city_quantity = cityIDsplit.length -1;

	var i = 0;
	for(i; i < city_quantity; i++){
		if(nowCityID == cityIDsplit[i]){
			break;
		}
	}
	
	if(i != city_quantity-1){
		nowCityID = cityIDsplit[i+1];
	}else{
		nowCityID = cityIDsplit[0];
	}	
	nowCitySave();
	
	if(g_timerUpdateSwitch)	{
        clearTimeout(g_timerUpdateSwitch);
        g_timerUpdateSwitch = null;
	}
	
	getWeather();
	
}

// 설정된 도시가 하나도 없을경우 설정 메세지 출력하기
function noDataview(){
	if(getCurrent() == "idle"){
		clearInterval(accuinTurn);
		accuinTurn = null;
		
		document.getElementById("message_div_"+acc_posValue).innerHTML = "<table onclick=\"goDailyApp('weathersearch');\"><tr><td>"+GetMessage("No city selected.")+"</td></tr></table>";
		showLayer("message_div_"+acc_posValue);
		hideLayer("con_div_"+acc_posValue);
		hideLayer("error_div_"+acc_posValue);
		hideLayer("idleUpdateTime");
		wetherData ="";
		setCacheObject(wetherData, "wetherData");
	}else{
	    //document.getElementById("updateTime").innerHTML = "";
	}
	
}

// 데이터 오류시 IDLE 및 WETHER 화면에 XML 에러 표시
function noDataweather(){
	clearInterval(accuinTurn);
	hideLayer("error_div_1");
	hideLayer("con_div_1");
    document.getElementById("idleUpdateTime").style.display = "none";
    document.getElementById("con_div_1").style.display = "none";
	document.getElementById("message_div_1").innerHTML = "<table onclick=\"goDailyApp('weathersearch');\"><tr><td>"+GetMessage("No data")+"</td></tr></table>";
	document.getElementById("message_div_1").style.display = "block";
	
	hideRefresh();
}

// app setting off
function tabConnectAccu(){
	clearInterval(accuinTurn);
	clearTimeout(g_timerUpdateSwitch);
	
	hideLayer("error_div_1");
	hideLayer("con_div_1");
    document.getElementById("idleUpdateTime").style.display = "none";
    document.getElementById("con_div_1").style.display = "none";
	document.getElementById("message_div_1").innerHTML = "<table onclick=\"goDailyApp('setting_0');\"><tr><td>"+GetMessage("Tap to connect")+"</td></tr></table>";
	document.getElementById("message_div_1").style.display = "block";
}


//저장된 xml 값에 업데이트된 시간을 추가해준다.
function showWeatherMain(weatherXml){
	
	wetherData = weatherXml;
	
	//saveWetherData();
	refreshUIScreen();
}

//현재 뿌려진 날씨 정보를 현재 도시ID 값으로 저장한다.
function saveWetherData(){
	//setCacheObject(wetherData,nowCityID);
	
	//writeFileData(accuData_filename, wetherData);
	setCacheObject(wetherData, "wetherData");
	
	isExistFileData = true;
}

function setUpdateTimeAccu(){
	if(g_timerUpdateSwitch){
		clearTimeout(g_timerUpdateSwitch);
		g_timerUpdateSwitch = null;
	}
	
    var perValue = updateValue;
    
    if(perValue == "0" || perValue == null || perValue == "") return;

    // 0시 기준으로 업데이트
    var nowDate = new Date();
    var lastUpdateTime = new Date(getCacheObject("acc_lastUpdateTime"));
    var nPer = Number(perValue);
    var rNow = nPer - ((nowDate.getHours()*60 + nowDate.getMinutes())%nPer);
    var _GUnow = new Date(nowDate.getYear(), nowDate.getMonth(), nowDate.getDate(), nowDate.getHours(), nowDate.getMinutes());
    var _GUlast = new Date(lastUpdateTime.getYear(), lastUpdateTime.getMonth(), lastUpdateTime.getDate(), lastUpdateTime.getHours(), lastUpdateTime.getMinutes());
    var _GUgap = (_GUnow-_GUlast)/(60*1000);
    var _GUlastIn = getCacheObject("acc_lastInterval");
    _GUlastIn = isNaN(_GUlastIn) ? "0" : _GUlastIn;
    if((rNow >= nPer && _GUgap != 0) || (_GUgap>Number(_GUlastIn) && Number(_GUlastIn) > 0)) { // 대기화면에서 활성화됐을경우 추가
        setCacheObject(nowDate.toUTCString(), "acc_lastUpdateTime"); //v0.4 modify
        if (document.getElementById("accesserror").style.display != "block") {
        	loadInfoAlarmSettingValue();
            //getWeather("idle", "Y");
        	init_accuweather(1, "Y");
        	setCacheObject(nowDate.toUTCString(), "acc_lastUpdateTime");
        }
    }

    setCacheObject(rNow, "acc_lastInterval"); // 대기화면에서 활성화됐을경우 추가    
   
    g_timerUpdateSwitch = setTimeout(setUpdateTimeAccu, rNow * 1000 * 60);
}

function currentMeasureTemp(temperature){
	var result = 0;
	if (unitValue == 'unit_cBox') {
		result = temperature;
	} else {
		result = centigradeToFahrenheit(temperature);
	}
	return result;
}

// 섭씨 -> 화씨 변경하기
function centigradeToFahrenheit(centi)  //화占쏙옙 占쏙옙占?
{
	return Math.round(centi * 1.8 + 32);
}

// 기본 설정 로딩
function loadsetSetting(){
	citysplit = cityList.split(',');
	cityIDsplit = cityList_ID.split(',');
	//document.getElementById("test_cnt").innerHTML = cityIDsplit.length+" [] "+cityList_ID;
}

//로고링크
function accuSitego(){
	var url = "";
	if(nowCityID != "")
		url = APIs.accuSitego1+nowCityID;
	else
		url = APIs.accuSitego2;
	
	try{
		widget.openURL(url);
	}catch(e){
		location.href = url;
	}
}

//idle
function getIdleImgName(code, time) {
    var dayNight = "";
	var imgName = "";
/*
    switch(time.substr(0,2)) {
        case "06": case "07": case "08": case "09": case "10": case "11": case "12": case "13": case "14": case "15": case "16": case "17":
            dayNight = "day";
            break;
            
        case "18": case "19": case "20": case "21": case "22": case "23": case "00": case "01": case "02": case "03": case "04": case "05":
            dayNight = "night";
            break;
        
        default: dayNight = "day";
    }
*/
	switch(code) {
		case "01": case "02": case "03": case "05" : case "33": case "34": case "37": case "30" :
			imgName = "widget_alarm_weather_01.png";
            
            return imgName;
            
		case "04": case "06": case "11": 
			imgName = "widget_alarm_weather_02.png";
            
            return imgName;
            
		case "07": case "08": case "31": case "35": case "36": case "38": case "32" :
			imgName = "widget_alarm_weather_03.png";
            
            return imgName;
            
		case "14": case "13":
			imgName = "widget_alarm_weather_04.png";
            
            return imgName;
            
		case "17":
			imgName = "widget_alarm_weather_05.png";
            
            return imgName;
            
		case "15": case "16": case "41": case "42":
			imgName = "widget_alarm_weather_06.png";
            
            return imgName;
            
		case "12": case "18": case "26": case "39": case "40":
			imgName = "widget_alarm_weather_07.png";
            
            return imgName;

		case "19": case "20": case "22": case "23": case "43": case "44":
			imgName = "widget_alarm_weather_08.png";
            
            return imgName;
            
		case "21":
			imgName = "widget_alarm_weather_09.png";
            
            return imgName;

		case "24": case "25": case "29":
			imgName = "widget_alarm_weather_10.png";
            
            return imgName;           
            
	   default: return "ac_weather";
	}
}

//로컬시간으로 낮인지 밤인지 구분함
function isDayNight(){
    
    var tmpTime = new Date();
    if(delay_time != null && delay_time != ""){
        tmpTime.setTime(tmpTime.getTime()+Number(delay_time));
    }
	var	tmpHour = tmpTime.getHours()+"";

    switch(tmpHour) {
        case "06": case "07": case "08": case "09": case "10": case "11": case "12": case "13": case "14": case "15": case "16": case "17":
            return "day"
        case "18": case "19": case "20": case "21": case "22": case "23": case "00": case "01": case "02": case "03": case "04": case "05":
            return "night";
        default: 
            return "day";
    }

}

/**
 * idle auto scrolling mode change
 * 
 */
function accu_goAutoScroll(){

	if(accuinTurn){
		clearInterval(accuinTurn);
		accuinTurn = null;
	}

    if(accu_autoScroll == "on"){
        ///turnSetting();
        if ( idleAccuObjList.length > 1 ) accuinTurn = setInterval( function() { displayIdleAccu('next'); } , 5000);
    }else{
        //noTurnSetting(item);
    }
}

function accRetry(){
	hideRefreshOrNetworkError('accnetworkerror');
	setTimeout( function() { hideRefreshOrNetworkError( "accnetworkerror" ); }, 3000 ); 
	retryFlag = true;
	/*
	if(confirm(retryCityID)){
	try{
		init_accuweather('1', 'Y');
	}catch(e){alert(e);}
	}
	*/
	try{
		init_accuweather('1', 'Y');
	}catch(e){
		//alert(e);
	}
}


/*****************************************************************************************************************************************
 * YAHOO FINANCE
 *****************************************************************************************************************************************/

var yahoo_posValue = 2;

var baseParam = { //요청 XML 상단
	common: ""			
};

var updateFlag = false;
var infoFlag = false;

var rollingCounter = -1; //idle rolling index
var idleStockObjList = new Array();
var arrRollingHTML = new Array();

var url; //데이터 요청 URL
var inTurn;
var g_scUpdateCheckd; //오토스크롤 설정값
var setUpdateTime; // 현재 선택된 setting update time
var reqSymbol = "";
var goUpdateTimer;
var isExistSymbol = false;
var selectedSymbol = "";

var yahoo_updateValue = 0;
var isExistFileDataYah = false;

var needYahooRequest = false;

var stockNmArray = null;
var stockSbArray = null;

function parseYahooApiData(apiXml){

	yahoo_updateValue = getXmlData(apiXml,"AutoRefresh");
	if(yahoo_updateValue != null && yahoo_updateValue != ""){
		if(yahoo_updateValue == "1"){
			yahoo_updateValue = "30";
		}else if(yahoo_updateValue == "2"){
			yahoo_updateValue = "60";
		}else if(yahoo_updateValue == "3"){
			yahoo_updateValue = "180";
		}
	}else{
		yahoo_updateValue = "0";
	}

	if(getXmlData(apiXml,"AutoScroll") == "0"){
		g_scUpdateCheckd = "off";
	}else{
		g_scUpdateCheckd = "on";
	}	
	
	var tmpStockList = apiXml.getElementsByTagName("Stock");
	var headerXml = "";
	var footerXml = "";
	var xmlValue = "";
	
	var saveXml = "";
	
	if(tmpStockList && tmpStockList.length>0){
		
		isExistSymbol = true;
		headerXml = "<YahooFinance><LastUpdateTick>"+getNowTimestamp()+"</LastUpdateTick><StockPriceInfo>";
		footerXml = "</StockPriceInfo></YahooFinance>";
		
		stockNmArray = null;
		stockSbArray = null;
		stockNmArray = new Array();
		stockSbArray = new Array();
		
		for ( var i=0; i<tmpStockList.length; i++ ) {
			xmlValue += "<StockPrice>";
			xmlValue += "<Name>"+escape(tmpStockList[i].getElementsByTagName("Name")[0].firstChild.data)+"</Name>";
			xmlValue += "<Symbol>"+tmpStockList[i].getElementsByTagName("Symbol")[0].firstChild.data+"</Symbol>";
			xmlValue += "</StockPrice>";
			
			stockNmArray.push(tmpStockList[i].getElementsByTagName("Name")[0].firstChild.data);
			stockSbArray.push(tmpStockList[i].getElementsByTagName("Symbol")[0].firstChild.data);
		}
		
		saveXml = headerXml + xmlValue + footerXml;
		setCacheObject( saveXml, "marketList" );
		needYahooRequest = true;
	}else{
		saveXml ="";
		setCacheObject( saveXml, "marketList" );
		setCacheObject( saveXml, "marketListTemp" );
		needYahooRequest = false;
		//isExistSymbol = false;
	}
	
	//saveXml = headerXml + xmlValue + footerXml;

	//setCacheObject( saveXml, "marketList" );
	
	var yahoo_tmpdata = "";
	
	try{
		//yahoo_tmpdata = getFileData(financeData_filename);
		yahoo_tmpdata = getCacheObject("marketListTemp");
	}catch(e){}
	
	
	if(yahoo_tmpdata != ""){
		var old_filedata = getTextToXmlDOM(yahoo_tmpdata);
		var	setting_stock_list = getTextToXmlDOM(saveXml);

		var old_item_list = old_filedata.getElementsByTagName("StockPrice");
		var setting_symbol_list = setting_stock_list.getElementsByTagName("StockPrice");
		
		//stockSbArray.split(",");
		
		var compareStock = stockSbArray.toString();
		 	compareStock = compareStock.split(",");
		//alert(compareStock);
		if(old_item_list.length > 0 && setting_symbol_list.length > 0 || old_item_list.length!=setting_symbol_list.length){
			
			for(var i=0; i<setting_symbol_list.length; i++){
				
				if(getXmlData(old_item_list[i],"Symbol") == getXmlData(setting_symbol_list[i],"Symbol")){
					needYahooRequest = false;
					continue;
				}else{
					needYahooRequest = true;
					break;
				}
				
				/*if(getXmlData(old_item_list[i],"Symbol") == getXmlData(setting_symbol_list[i],"Symbol")){
					needYahooRequest = false;
					continue;
				}else{
					needYahooRequest = true;
					break;
				}*/
			}
		}else{
			needYahooRequest = true;
		}
	}else{
		needYahooRequest = true;
	}
	
	if(!needYahooRequest){
		setCacheObject( yahoo_tmpdata, "marketList" );
	}
}

function init_yahoo(posValue, isRefresh){

	parseYahooApiData(getYahooInfo());
	
	if(posValue != null) yahoo_posValue = posValue;
	
	/* on/off check start */
	
	var contentList;
	
	if(getContentInfo()){
		contentList = getContentInfo().getElementsByTagName("Content");
		yahoo_enable = true;
		for(var i=0; i<contentList.length; i++){
			var content = contentList[i];
			if(getXmlData(content, "Type")=="2" && getXmlData(content, "Enable")=="0"){
				yahoo_enable = false;
				break;
			}
		}
		
		if(!yahoo_enable){
			tabConnectYahoo();
			return;
		}
	}
	/* on/off check end */
	
	baseParam.common = getBaseParam();
    
	//요청 URL
	url = APIs.g_url+getUniqueVal();
	
	//설정된 업데이트 주기가 없다면 Default 값으로 설정
	if(procXmlNode.isNull(yahoo_updateValue)){
		yahoo_updateValue = "0";
	}

	getMarketData("N", isRefresh);
}

function goQuotesInfo(){
	openURL(APIs.delayedquotes);
}

function yahoo_idleLoad(){
	
    var saveXml = getCacheObject("marketList"); //저장된 market list
    
    if( !procXmlNode.isNull( saveXml ) ){ //market list 가 존재한다면
	    var itemList = getTextToXmlDOM(saveXml); //dom 생성
	    
	    var lastUpdated = getXmlData(itemList,"LastUpdateTick");
	    
	    if(lastUpdated != "" && lastUpdated != null){
			//출력될 마지막 업데이트 시간
			var updateCal = time_stamp2Date( lastUpdated );
			lastUpdated = dFormat.getDateFormat( ( 1900 + updateCal.getYear() ) + "/" + ( updateCal.getMonth() + 1 ) + "/" + updateCal.getDate(), updateCal.getHours() + ":" + (updateCal.getMinutes()<10?"0":"") + updateCal.getMinutes() );
	    }
	
		
	    var item = itemList.getElementsByTagName("StockPrice");
    
    	var html,name,price,change,changepercent,className,symbol,labelPrecision,link,tempSb,stockIndex;
    	var changeImg = "";
    	var persentClassName = "";
    	var changeClassName = "";
    	var symComp =0;
    	var stockInfo ="";
    	idleStockObjList = null;
    	idleStockObjList = new Array();	//idle stock array
    	
    	if(item && item.length > 0){
	    	//for( var i=0; i<item.length; i++ ) {
	    	for( var i=0; i<stockSbArray.length; i++ ) {
	    		
	    		symbol = getXmlData(item[symComp],"Symbol"); //종목 key
	    		//alert(symbol+"===="+stockSbArray[i]);
	    	var compareStock = stockSbArray.toString();
		 		compareStock = compareStock.split(",");
			//	if(compareStock.indexOf(getXmlData(old_item_list[i],"Symbol"))>= 0){	
	    		
	    		
	    	//if(symbol==stockSbArray[i]){
	    	if(compareStock.indexOf(symbol)>= 0&&emptyStock(stockSbArray[i],symbol)){
	    		
	    		//alert("Ok");
	    		//lastUpdated = getXmlData(item[i],"Timestamp"); //update time
	    		//name = unescape( getXmlData(item[i],"Name") ); //종목명
	    		//name = stockNmArray[i];
	    		//if(tempSb==symbol)
	    		//tempSb = stockSbArray[i];
	    		//alert(tempSb+"==="+symbol);
	    		for ( var j=0; j<stockSbArray.length; j++ ) {
	    			if(stockSbArray[i]==getXmlData(item[j],"Symbol")){
	    				//name = stockNmArray[j];
	    				//stockIndex = j;
	    				break;
	    			}
	    		}
	    		name = stockNmArray[i];
	    		stockIndex =i;
	    		price = getXmlData(item[j],"Price"); //종목가
	    		change = getXmlData(item[j],"Change"); //변동값
//	    		change = "";
	    		changepercent = getXmlData(item[j],"Percent"); //변동값(%)
	    		//link = getXmlData(item[i],"link"); //변동값(%)
	    		symComp++;
	    		changeImg = "";
	    	    persentClassName = "";
	        	changeClassName = "";
	    		   		
	    		var infoHtml = "";
	
	    		var arrowImg = "";
	    		var pointContent = "";
	    		
	    		if(change > 0){ //주식이 올랐을 경우
	    			arrowImg = "+";
	    			pointContent = "up";
	    		//	change = change.substr(1, change.length);
	    		}else if(change < 0){ //주식이 떨어졌을 경우
	    			arrowImg = "";
	    			pointContent = "down";
	    		//	change = change.substr(1, change.length);
	    		}else if(change == 0){ //변동이 없다면
	    			arrowImg = "&nbsp;";
	    			changepercent = "";
	    			pointContent = "noChange";
	    			//pointContent = "equal";
	    		}else {
	    			arrowImg = "&nbsp;";
	    			changepercent = "";
	    			pointContent = "equal";
	    			//pointContent = "equal";
	    		}
	    		
	    		//표시값 처리
	    		//labelPrecision = toPriceFixVal(Number(price));
	    		//price = Number(price).toFixed(labelPrecision);   		
	    		price = formatNumber(price);
	    		price = commify(price);
	    		//price = stockInfoPriter( price, "0.00" );
	    		
	    		change = formatNumber(change,{abs:true});
	            change = commify(change);
	    		//name+= " TTTAASDFAsdfaskdfj";
	    		if(name.length > 30) name = name.substring(0,28) + "...";
	    		stockInfo = "<dt>"+price+"</dt>";
	    		
	    		//var stockInfo = "<dt>"+commify(price)+"</dt>";
	    		
	    		stockInfo += "<dd><p>";
	    		if(pointContent == "equal"){
	    			stockInfo += "&nbsp;";
	    		}else{
	    			stockInfo += change+" ("+arrowImg+formatNumber(changepercent)+"%)";
	    		}
	    		stockInfo += "</p><span><table><tr><td>"+name+"</td></tr></table></span></dd>";
	    		
	    		//종목명 말줄임 처리
	    	}else{
	    		//alert("No");
	    		name = stockNmArray[i];
	    		if(name.length > 30) name = name.substring(0,28) + "...";
	    		symbol = stockSbArray[i]
	    		stockIndex =i;
	    		price = ""; //종목가
	    		change = ""; //변동값
	    		changepercent = ""; //변동값(%)
	    		
	    		changeImg = "";
	    	    persentClassName = "";
	        	changeClassName = "";
	    		   		
	    		var infoHtml = "";
	
	    		var arrowImg = "";
	    		var pointContent = "nodata";
	    		
	    		stockInfo = "<dt>No data</dt>";
	    		
	    		//var stockInfo = "<dt>"+commify(price)+"</dt>";
	    		
	    		stockInfo += "<dd><p style='padding: 0px 0px 0px 0px; margin: 0px 0px 1px 25px;'>";
	    		
	    			stockInfo += "No data";
	    		
	    		stockInfo += "</p><span><table><tr><td>"+name+"</td></tr></table></span></dd>";
	    		
	    		//종목명 말줄임 처리
	    		
	    	}
	    		
	    		
	    		
	    		
	    		
	    		//저장될 market obj 에 바인딩
	    		var idleObj = new Object;
	    		idleObj.stockInfo = stockInfo;
	    		idleObj.pointContent = pointContent;
	    		idleObj.idleSymbol = symbol;
	    		idleObj.lastUpdated = lastUpdated;
	    		idleObj.stockIndex = stockIndex;
	    		//idleObj.link = link;
	    		
	    		//idle market list
	    		idleStockObjList.push(idleObj);
	    		
	    	}
    	}
    	setCacheObject( saveXml, "marketListTemp" );
	} else {
	    //idle market list
	    idleStockObjList = new Array();
	    
	    var checkTemp=getCacheObject("marketListTemp");
	    if(!procXmlNode.isNull(checkTemp)){
	    	setCacheObject( checkTemp, "marketList" );
	    	yahoo_idleLoad();
	    }else{
	    	displayIdleNoStock();
	    }
	    	
	}
	
	setCacheObject(new Date().toUTCString(),"lastUpdateTime");
	
	hideLayer("message_div_"+yahoo_posValue);
	hideLayer("error_div_"+yahoo_posValue);
	showLayer("con_div_"+yahoo_posValue);
	
	//display idle
	displayIdleYahoo();
	
	//auto refresh start
	goUpdate();
	
	//auto scroll init
	goAutoScroll(item);	
}

function emptyStock(setSym,saveSym){ //데이터 유무 체크
	var emptyFlg =false;
	if(needYahooRequest){
		if(setSym==saveSym){
			emptyFlg=true;	   	
		}else{
			emptyFlg =false;
		}
		
		
	}else{
			emptyFlg=true;
	}
	
	return emptyFlg;		
}

function yahoo_failLoad(){
	
	for( var i=0; i<stockSbArray.length; i++ ) {
		
		 	name = stockNmArray[i];
		    stockIndex =i;
		    price = ""; //종목가
		    change = ""; //변동값
		    changepercent = ""; //변동값(%)
		    symbol=stockSbArray[i];
		    changeImg = "";
		    persentClassName = "";
		    changeClassName = "";
		    stockIndex =i;   		
	  	var infoHtml = "";
	
	    var arrowImg = "";
	    var pointContent = "nodata";
		    stockInfo = "<dt>No data</dt>";
		    stockInfo += "<dd><p style='padding: 0px 0px 0px 0px; margin: 0px 0px 1px 25px;'>";
		    stockInfo += "No data";
		    stockInfo += "</p><span><table><tr><td>"+name+"</td></tr></table></span></dd>";
	    		
	    var idleObj = new Object;
	    	idleObj.stockInfo = stockInfo;
	    	idleObj.pointContent = pointContent;
	    	idleObj.idleSymbol = symbol;
	    	idleObj.stockIndex = stockIndex;
	    	idleStockObjList.push(idleObj);
	}
	
	hideLayer("message_div_"+yahoo_posValue);
	hideLayer("error_div_"+yahoo_posValue);
	showLayer("con_div_"+yahoo_posValue);
	
	displayIdleYahoo();
	goUpdate();
	goAutoScroll(stockSbArray);	
}

function yahoo_idleUpdate(){
    document.getElementById('yahoo_idleRefreshImg').src = "images/btn_refresh_on.png";
    setTimeout(
	  function(){document.getElementById('yahoo_idleRefreshImg').src = "images/btn_refresh_off.png";getMarketData();}
    ,300);
}

function setTimeArrowNextYah(){
    document.getElementById('yahoo_idleRightBTImg').src = "images/btn_next_on.png";
	setTimeout(
	  function(){document.getElementById('yahoo_idleRightBTImg').src = "images/btn_next_off.png";displayIdleYahoo('next');},300);

}

function setTimeArrowPrevYah(){
    document.getElementById('yahoo_idleLeftBTImg').src = "images/btn_prev_on.png";
	setTimeout(
	  function(){document.getElementById('yahoo_idleLeftBTImg').src = "images/btn_prev_off.png";displayIdleYahoo('prev');},300);

}

/**
 * idle 을 그린다
 * 
 * @param rqDirection 진행방향( prev, next )
 */
function displayIdleYahoo( rqDirection ){
    

    if ( idleStockObjList && idleStockObjList.length > 0 ) { // market list 가 있을경우

    
        if ( rqDirection == "next" ) { //next
        
            rollingCounter = ( rollingCounter == idleStockObjList.length - 1 ) ? 0 : rollingCounter + 1;
            
        } else if ( rqDirection == "prev" ) { //prev
        
            rollingCounter = ( rollingCounter == 0 ) ? idleStockObjList.length - 1 : rollingCounter - 1;
            
        } else {
            
          //  if ( rollingCounter <= 0 || rollingCounter > idleStockObjList.length - 1 ) {
                rollingCounter = 0; //rolling index 초기화
               
         //   }
            
        }
        var obj;    
        //alert(rqDirection);
        if(selectedSymbol != "" && rqDirection != "next"){
        	//alert("ddd");
            for(var i=0;i < idleStockObjList.length;i++){
            	
                if(selectedSymbol == idleStockObjList[i].idleSymbol){
                    obj = idleStockObjList[i];
                    rollingCounter = i;
                }
            }
        }else{
        	//alert(rollingCounter);
            obj = idleStockObjList[ rollingCounter ]; //출력할 obj 추출
        }
      	/** **/
		    for(var i = 0;i<stockSbArray.length ; i++){
		    	if(!procXmlNode.isNull(idleStockObjList[i])){
			    	if(stockSbArray[rollingCounter]==idleStockObjList[i].idleSymbol){
			    		 obj = idleStockObjList[i];
			    		 break;
			    	}else{
			    		
			    	}
		    	}
		    }
      //  alert(i);
       
        
        
        if ( obj ) {
        	hideLayer("message_div_"+yahoo_posValue);
        	showLayer("quotesInfo");
        	if(!procXmlNode.isNull(obj.lastUpdated)){
	        	showLayer("idleUpdateTimeYah");
	    		document.getElementById("idleUpdateTimeYah").innerHTML = obj.lastUpdated;
        	}
    		document.getElementById("con_div_"+yahoo_posValue).setAttribute( "onclick", "goDailyApp( 'stock_"+obj.stockIndex+"' )" );
    		document.getElementById("con_div_"+yahoo_posValue).innerHTML = obj.stockInfo;
    		//document.getElementById("pointContent").innerHTML = obj.pointContent;   
    		document.getElementById("con_div_"+yahoo_posValue).setAttribute("class", obj.pointContent);
    		document.getElementById("yahoo_logo").setAttribute( "onclick", "goDailyApp( 'stock_"+obj.stockIndex+"' )" );
        } else {
        	document.getElementById("con_div_"+yahoo_posValue).setAttribute( "onclick", "goDailyApp( 'stock_"+rollingCounter+"' )" );
            displayIdleNoStock(); //no stock 출력
            
        }
        
    } else {
    	document.getElementById("con_div_"+yahoo_posValue).setAttribute( "onclick", "goDailyApp( 'stock_"+rollingCounter+"' )" );
        displayIdleNoStock(); //no stock 출력
    }
        
}

/**
 * idle no stock 상황을 그린다
 * 
 */
function displayIdleNoStock() {
	clearInterval(inTurn);
	inTurn = null;
	if(document.getElementById("con_div_2").style.display!="block"||!isExistSymbol){
			
		hideLayer("con_div_"+yahoo_posValue);
		hideLayer("quotesInfo");
		hideLayer("error_div_"+yahoo_posValue);
		showLayer("message_div_"+yahoo_posValue);
		document.getElementById("idleUpdateTimeYah").innerHTML = "";
		
		if(isExistSymbol){
			//document.getElementById("message_div_"+yahoo_posValue).innerHTML = "<table onclick=\"goDailyApp('stocksearch');\"><tr><td>"+GetMessage("No Data")+"</td></tr></table>";
			yahoo_failLoad();
		}else{
			document.getElementById("message_div_"+yahoo_posValue).innerHTML = "<table onclick=\"goDailyApp('stocksearch');\"><tr><td>"+GetMessage("No items selected.")+"</td></tr></table>";
		}
	}else{
		hideLayer("con_div_"+yahoo_posValue);
		hideLayer("quotesInfo");
		hideLayer("error_div_"+yahoo_posValue);
		showLayer("message_div_"+yahoo_posValue);
		document.getElementById("idleUpdateTimeYah").innerHTML = "";
		
		if(isExistSymbol){
			//document.getElementById("message_div_"+yahoo_posValue).innerHTML = "<table onclick=\"goDailyApp('stocksearch');\"><tr><td>"+GetMessage("No data")+"</td></tr></table>";
			yahoo_failLoad();
		}else{
			document.getElementById("message_div_"+yahoo_posValue).innerHTML = "<table onclick=\"goDailyApp('stocksearch');\"><tr><td>"+GetMessage("No items selected.")+"</td></tr></table>";
		}
	}
}

/**
 * idle 통신 오류 상황을 그린다
 * network, access, xml 에러시 출력
 * 
 */
function displayIdleError() {
	document.getElementById("message_div_"+yahoo_posValue).innerHTML = "<table onclick=\"goDailyApp('stocksearch');\"><tr><td>"+GetMessage("No data")+"</td></tr></table>";
}

// yahoo off
function tabConnectYahoo(){
	clearInterval(inTurn);
	clearTimeout(goUpdateTimer);
	
	hideLayer("con_div_"+yahoo_posValue);
	hideLayer("quotesInfo");
	hideLayer("error_div_"+yahoo_posValue);
	showLayer("message_div_"+yahoo_posValue);
	document.getElementById("idleUpdateTimeYah").innerHTML = "";
	document.getElementById("message_div_"+yahoo_posValue).innerHTML = "<table onclick=\"goDailyApp('setting_0');\"><tr><td>"+GetMessage("Tap to connect")+"</td></tr></table>";	
}

/**
 * idle auto scrolling mode change
 * 
 */
function goAutoScroll(){
//alert(item.length);
	if(inTurn){
		clearInterval(inTurn);
		inTurn = null;
	}
    //g_scUpdateCheckd = 'on';
    if(g_scUpdateCheckd=="on"){
        ///turnSetting();
        if ( idleStockObjList.length > 1 ) inTurn = setInterval( function() {displayIdleYahoo('next'); } , 5000);
    }else{
        noTurnSetting();
    }
}



/**
 * idle setting (auto scroll on)
 * 
 */
function turnSetting(){

    var idle_pre = document.getElementById("yahoo_idleLeftBT");
    var idle_nxt = document.getElementById("yahoo_idleRightBT");
    idle_pre.style.display = "none";
    idle_nxt.style.display = "none";
}



/**
 * idle setting (auto scroll off)
 * 
 */
function noTurnSetting(item) {
    
    var idle_pre = document.getElementById("yahoo_idleLeftBT");
    var idle_nxt = document.getElementById("yahoo_idleRightBT");
    
    //idle_pre.style.display = "block";
    //idle_nxt.style.display = "block";
}


/**
 * 종목 정보 요청 callback
 * 
 */
function callbackStockData( result ) {
    
	try {
		var nowTimestamp = getNowTimestamp();
		var headerXml = "<YahooFinance><LastUpdateTick>"+nowTimestamp+"</LastUpdateTick><StockPriceInfo>";
		var footerXml = "</StockPriceInfo></YahooFinance>";
		var xmlValue = "";
		var xmlWrite = "";
		var arrSymbol = new Array();
		//alert(result.resText);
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
			change = stockInfoPriter( getXmlData(item[i],"change"), "" );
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
			
			xmlValue += "<StockPrice>";
//			xmlValue += "<Name>"+escape(name)+"</Name>";
			xmlValue += "<Name>"+escape(name)+"</Name>";
			xmlValue += "<Symbol>"+symbol+"</Symbol>";
			xmlValue += "<Price>"+price+"</Price>";
			xmlValue += "<Change>"+change+"</Change>";
			xmlValue += "<Percent>"+changepercent+"</Percent>";
			//xmlValue += "<Timestamp>"+timestamp+"</Timestamp>";
			xmlValue += "<Timestamp>"+nowTimestamp+"</Timestamp>";
			xmlValue += "</StockPrice>";
			
			xmlWrite += "<StockPrice>";
			xmlWrite += "<Name>"+name+"</Name>";
//			xmlWrite += "<Name>"+escape(name)+"</Name>";
			xmlWrite += "<Symbol>"+symbol+"</Symbol>";
			xmlWrite += "<Price>"+price+"</Price>";
			xmlWrite += "<Change>"+change+"</Change>";
			xmlWrite += "<Percent>"+changepercent+"</Percent>";
			//xmlValue += "<Timestamp>"+timestamp+"</Timestamp>";
			xmlWrite += "<Timestamp>"+nowTimestamp+"</Timestamp>";
			xmlWrite += "</StockPrice>";
			
		}

		var saveXml = getCacheObject("marketList");

		//결과 저장
		saveXml = headerXml + xmlValue + footerXml;
		xmlWrite = headerXml + xmlWrite + footerXml;
		setCacheObject( saveXml, "marketList" );

		isExistFileDataYah = true;

		yahoo_idleLoad();
		
		updateFlag = false;
		
		hideRefresh();
		return;
		
		/*
        //기존에 저장된 데이터가 없다면 새로 만들고 있다면 끝에 새 내용을 붙인다
		if ( !saveXml || procXmlNode.isNull(saveXml) ) {
			saveXml = headerXml + xmlValue + footerXml;
		}else{
			saveXml = saveXml.replace( footerXml, "" );
			saveXml = saveXml + xmlValue + footerXml;
		}
		
		
		//market list 저장
		setCacheObject(saveXml, "marketList");
		*/

	} catch(e) {
		
		var checkTemp=getCacheObject("marketListTemp");
		if(!procXmlNode.isNull(checkTemp)){
			setCacheObject( checkTemp, "marketList" );
			yahoo_idleLoad();
		}else{
			displayIdleNoStock();
		}
		
		
		hideRefresh();
	}
	
	hideRefresh();
    
}


/**
 * 주식 정보 출력용
 * 
 */
function stockInfoPriter( str, defaultStr ) {
    
    if ( !str || str == "NaN" || str == "NaN%" || str == "N/A" || str == "N/A%" || str == "-%" || str == "-" ) return defaultStr;
    else return str;
}




/**
 * market list request
 * 
 */
function getMarketData(isUpdate, isRefresh){

	var saveXml = getCacheObject("marketList");

	if(procXmlNode.isNull(saveXml)){
		isExistSymbol = false;
		displayIdleNoStock();
		return;
	}else{
		//isExistSymbol = true;
	}
	if(document.getElementById("con_div_2").style.display == "none"){
        document.getElementById("error_div_2").style.display = "none";
        document.getElementById("message_div_2").style.display = "block"
        document.getElementById("message_div_2").innerHTML="<table><tr><td>"+GetMessage("Loading...")+"</td></tr></table>";        
    }
	//document.getElementById("message_div_"+yahoo_posValue).innerHTML = "<table><tr><td>"+GetMessage("Loading...")+"</td></tr></table>";
	if( isRefresh == "Y" || isUpdate == "Y" || needYahooRequest ){
		//alert("getMarketDataUp");
		var paramSymbol = "";
		var saveSymbol;
		var itemList = getTextToXmlDOM(saveXml);
		
		itemList = itemList.getElementsByTagName("StockPrice");
	
		
		for(var i=0;i<itemList.length;i++){
			
			saveSymbol = getXmlData(itemList[i],"Symbol");
			paramSymbol += "<symbol>" + saveSymbol + "</symbol>";
	
		}
		var baseUrl = baseParam["common"];
	
		baseUrl += "<query id='0' timestamp='"+ Math.floor( (new Date()).getTime() / 1000 ) + "' type='getquotes'><list>";
				   
		var endUrl = "</list></query></request>";
		var param = baseUrl + paramSymbol + endUrl;
		
		updateFlag = true;  
	
		hideLayer("error_div_"+yahoo_posValue);

		getXMLHTTPRequestPost(yahoo_posValue, url, callbackStockData, param);
	}else{
		//alert("idleLoad");
		yahoo_idleLoad();
	}
	
}


// auto refresh
function goUpdate(){
	if(goUpdateTimer){
		clearTimeout(goUpdateTimer);
		goUpdateTimer = null;
	}
	var perValue = yahoo_updateValue;
    
    if(perValue == "0" || perValue == "" || perValue == null) return;
    
    // 0시 기준으로 업데이트
    var nowDate = new Date();
    var lastUpdateTime = new Date(getCacheObject("lastUpdateTime"));
    var nPer = Number(perValue);
    var rNow = nPer - ((nowDate.getHours()*60 + nowDate.getMinutes())%nPer);
    var _GUnow = new Date(nowDate.getYear(), nowDate.getMonth(), nowDate.getDate(), nowDate.getHours(), nowDate.getMinutes());
    var _GUlast = new Date(lastUpdateTime.getYear(), lastUpdateTime.getMonth(), lastUpdateTime.getDate(), lastUpdateTime.getHours(), lastUpdateTime.getMinutes());
    var _GUgap = (_GUnow-_GUlast)/(60*1000);
    var _GUlastIn = getCacheObject("lastInterval");
    _GUlastIn = isNaN(_GUlastIn) ? "0" : _GUlastIn;
    if((rNow >= nPer && _GUgap != 0) || (_GUgap>Number(_GUlastIn) && Number(_GUlastIn) > 0)) { // 대기화면에서 활성화됐을경우 추가
        setCacheObject(nowDate.toUTCString(), "lastUpdateTime"); //v0.4 modify
        if (document.getElementById("accesserror").style.display != "block") {
        	loadInfoAlarmSettingValue();
            //getMarketData("Y");
            init_yahoo(2, "Y");
        }
    }

    setCacheObject(rNow, "lastInterval"); // 대기화면에서 활성화됐을경우 추가    
    
    goUpdateTimer = setTimeout(goUpdate, rNow * 1000 * 60);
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

//text byte check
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



/*****************************************************************************************************************************************
 * AP NEWS
 *****************************************************************************************************************************************/

var ap_autoScroll = false;
var ap_posValue = 3;
var ap_updateValue = null;
var ap_rollingCounter = -1; //idle rolling index
var ap_idleNewsObjList = new Array();
var ap_arrRollingHTML = new Array();

var ap_url; //데이터 요청 URL
var ap_inTurn;
var ap_g_scUpdateCheckd; //오토스크롤 설정값
var ap_setUpdateTime; // 현재 선택된 setting update time
var ap_goUpdateTimer;
var ap_savedata;

var ap_new_url;

function parseApApiData(apiXml){
	

	//var apiXml = getTextToXmlDOM(apiXml);
	
	ap_updateValue = getXmlData(apiXml,"AutoRefresh");
	
	if(ap_updateValue != null && ap_updateValue != ""){
		if(ap_updateValue == "1"){
			ap_updateValue = "30";
		}else if(ap_updateValue == "2"){
			ap_updateValue = "60";
		}else if(ap_updateValue == "3"){
			ap_updateValue = "180";
		}
		
	}else{
		ap_updateValue = "0";
	}
	
	if(getXmlData(apiXml,"AutoScroll") == "0"){
		ap_g_scUpdateCheckd = "off";
	}else{
		ap_g_scUpdateCheckd = "on";
	}	
	
	isExistFileDataAp = false;
	var ap_tmpdata = "";
	try{
		ap_tmpdata = getCacheObject("saveApData");
	}catch(e){}
	
	if(ap_tmpdata != ""){
		try{
			var tmpItem = getTextToXmlDOM(ap_tmpdata);
			var tmpList = tmpItem.getElementsByTagName("News")
			
			if(tmpList != null && tmpList.length > 0){
				isExistFileDataAp = true;
				ap_savedata = ap_tmpdata;
			}
		}catch(e){}		
	}
		

}

function init_ap(posValue, isRefresh){
	
	if(posValue != null) ap_posValue = posValue;
	
	/* on/off check start */
	
	var contentList;
	
	if(getContentInfo()){
		contentList = getContentInfo().getElementsByTagName("Content");
		ap_enable = true;
		for(var i=0; i<contentList.length; i++){
			var content = contentList[i];
			if(getXmlData(content, "Type")=="3" && getXmlData(content, "Enable")=="0"){
				ap_enable = false;
				break;
			}
		}
		
		if(!ap_enable){
			tabConnectAp();
			return;
		}
	}
	/* on/off check end */
	
	parseApApiData(getApInfo());
	
	//hideLayer("con_div_"+ap_posValue);
	hideLayer("error_div_"+ap_posValue);
	
	ap_url = APIs.ap_url;
	
	if(!isExistFileDataAp || isRefresh == "Y" ){
		getApNewsFeedUrl();
	}else{
		hideLayer("message_div_"+ap_posValue);
		saveDataLoad();
		showLayer("con_div_"+ap_posValue);
		displayIdleAp();
		ap_goAutoScroll(ap_idleNewsObjList);  
		ap_goUpdate();  
	}
}

function saveDataLoad(){
	//alert(getCacheObject("saveApData"));
	
	var savaXml = getTextToXmlDOM(ap_savedata);
	
	var timestamp = getXmlData(savaXml,"LastUpdateTick");
	var updateCal = time_stamp2Date(timestamp);
	var lastUpdated = dFormat.getDateFormat( ( 1900 + updateCal.getYear() ) + "/" + ( updateCal.getMonth() + 1 ) + "/" + updateCal.getDate(), updateCal.getHours() + ":" + (updateCal.getMinutes()<10?"0":"") + updateCal.getMinutes() );
	//alert(lastUpdated);
	var itemList = savaXml.getElementsByTagName("News");
	
	
	
	ap_idleNewsObjList = new Array();
	
	//var itemDom;
	
	for(var i=0; i<itemList.length; i++){
		//itemDom = itemList.item(i);
		
		var idleObj = new Object;
		
		idleObj.imgUrl = "";
		idleObj.title = getXmlData(itemList.item(i),"Title");//itemDom.getElementsByTagName("Title").item(0).firstChild.nodeValue;
		idleObj.content = getXmlData(itemList.item(i),"Content");//itemDom.getElementsByTagName("Content").item(0).firstChild.nodeValue;
		idleObj.lastUpdated = lastUpdated;
		idleObj.link = getXmlData(itemList.item(i),"Link");//itemDom.getElementsByTagName("Link").item(0).firstChild.nodeValue;
			    		
		//idle market list
		ap_idleNewsObjList.push(idleObj);
	}
}

function getApNewsFeedUrl(){
    if(document.getElementById("con_div_3").style.display == "none"){
        document.getElementById("error_div_3").style.display = "none";
        document.getElementById("message_div_3").style.display = "block"
        document.getElementById("message_div_3").innerHTML="<table><tr><td>"+GetMessage("Loading...")+"</td></tr></table>";        
    }
    
    //confirm("ap request!!!");
	getXMLHTTPRequest(ap_posValue, ap_url, callbackFeedUrl);
}

function callbackFeedUrl(apResult){
	
	try{
		if(apResult.status == "ok"){
			hideRefresh();
			
			var urlList = apResult.xmldom.getElementsByTagName("outline");
			var dom;
			
			if(urlList.length > 0){
				for(var i=0;  i < urlList.length; i++){
					dom = urlList.item(i);
					
					if( dom.getAttribute("xmlUrl") != null ){
						ap_new_url = dom.getAttribute("xmlUrl");
						break;
					}
				}
			
				getXMLHTTPRequest(ap_posValue, ap_new_url, callbackNewsData);
			}else{
				displayIdleNoAp();
				hideRefresh();
			}
		}else{
			displayIdleNoAp();
			hideRefresh();
		}
	}catch(e){
		displayIdleNoAp();		
		hideRefresh();
	}
	
}

var mediaNS = "http://search.yahoo.com/mrss/";
var contentNS = "http://purl.org/rss/1.0/modules/content/";
var vcontentNS = "http://rss.vervewireless.com/content/source/";

function callbackNewsData(apNewsResult){
	try{
		if(apNewsResult.status == "ok"){
			
			var itemList = apNewsResult.xmldom.getElementsByTagName("item");
			if(itemList.length>0){
				var dom, title, link, content, imgurl, lastUpdated, pubdate;
				
				ap_idleNewsObjList = new Array();
				var nowTimeStamp = getNowTimestamp();
				var header = "<ApNews><LastUpdateTick>"+nowTimeStamp+"</LastUpdateTick><NewsInfo>";
				var footer = "</NewsInfo></ApNews>";
				var saveXml = "";
				
				for(var i=0;  i < itemList.length && i < 10; i++){
					dom = itemList.item(i);
					
					title = dom.getElementsByTagName("title").item(0).firstChild.nodeValue;
					
					link = dom.getElementsByTagName("link").item(0).firstChild.nodeValue;
					
					if(dom.getElementsByTagNameNS(mediaNS, "content").item(0) != null){
						imgurl = dom.getElementsByTagNameNS(mediaNS, "content").item(0).getAttribute("url");
					}else{
						imgurl = "";
					}
					
					if(dom.getElementsByTagNameNS(contentNS, "encoded").item(0) != null){
						content = dom.getElementsByTagNameNS(contentNS, "encoded").item(0).firstChild.nodeValue;
					}else{
						content = "";
					}
					
					pubDate = dom.getElementsByTagName("pubDate").item(0).firstChild.nodeValue;
					//lastUpdated = dom.getElementsByTagName("pubDate").item(0).firstChild.nodeValue;
					
					//lastUpdated = new Date();
					
		    		var updateCal = time_stamp2Date(nowTimeStamp);
		    		lastUpdated = dFormat.getDateFormat( ( 1900 + updateCal.getYear() ) + "/" + ( updateCal.getMonth() + 1 ) + "/" + updateCal.getDate(), updateCal.getHours() + ":" + (updateCal.getMinutes()<10?"0":"") + updateCal.getMinutes() );
		    		
		    		
		    		saveXml += "<News>";
		    		saveXml += "<Title><![CDATA["+title+"]]></Title>";
		    		saveXml += "<Link><![CDATA["+link+"]]></Link>";
		    		saveXml += "<Image><![CDATA["+imgurl+"]]></Image>";
		    		saveXml += "<pubDate>"+pubDate+"</pubDate>";
		    		saveXml += "<Content><![CDATA["+content+"]]></Content>";
		    		saveXml += "</News>";
		    		
		    		
		    		//저장될 market obj 에 바인딩
		    		var idleObj = new Object;
		    		if(imgurl != ""){
		    			//idleObj.imgUrl = "<img src='"+imgurl+"' width=115px height=85px/>";
		    			idleObj.imgUrl = "";
		    		}else{
		    			idleObj.imgUrl = "";
		    		}
		    		idleObj.news_content = "<em>"+title+"</em><br />"+content;
		    		idleObj.title = title;
		    		idleObj.content = content;
		    		idleObj.lastUpdated = lastUpdated;
		    		idleObj.link = link;
		    			    		
		    		//idle market list
		    		ap_idleNewsObjList.push(idleObj);
	
				}
	
				setCacheObject(header+saveXml+footer, "saveApData");
				
				isExistFileDataAp = true;
				
				//display idle
				displayIdleAp();
	
				hideLayer("message_div_"+ap_posValue);
				showLayer("con_div_"+ap_posValue);
				showLayer("idleUpdateTimeAp");
	
				hideRefresh();
				
				//auto refresh start
				setCacheObject(new Date().toUTCString(),"ap_lastUpdateTime");
				
				ap_goUpdate();
				
				//auto scroll init
				ap_goAutoScroll(itemList);	
			}else{
				ap_idleNewsObjList = new Array();
				displayIdleNoAp();
				hideRefresh();
			}
			
		}else{
			ap_idleNewsObjList = new Array();
			displayIdleNoAp();
			hideRefresh();
		}
		
	}catch(e){
		ap_idleNewsObjList = new Array();
		displayIdleNoAp();		
		hideRefresh();
	}
}

function ap_idleUpdate(){
    document.getElementById('ap_idleRefreshImg').src = "images/btn_refresh_on.png";
    setTimeout(
	  function(){document.getElementById('ap_idleRefreshImg').src = "images/btn_refresh_off.png";init_ap();},300);
}

function setTimeArrowNextAp(){
    document.getElementById('ap_idleRightBTImg').src = "images/btn_next_on.png";
	setTimeout(
	  function(){document.getElementById('ap_idleRightBTImg').src = "images/btn_next_off.png";displayIdleAp('next');},300);

}

function setTimeArrowPrevAp(){
    document.getElementById('ap_idleLeftBTImg').src = "images/btn_prev_on.png";
	setTimeout(
	  function(){document.getElementById('ap_idleLeftBTImg').src = "images/btn_prev_off.png";displayIdleAp('prev');},300);

}

/**
 * idle 을 그린다
 * 
 * @param rqDirection 진행방향( prev, next )
 */
function displayIdleAp( rqDirection ){    
    
    if ( ap_idleNewsObjList && ap_idleNewsObjList.length > 0 ) { // market list 가 있을경우
    
        if ( rqDirection == "next" ) { //next
        
            ap_rollingCounter = ( ap_rollingCounter == ap_idleNewsObjList.length - 1 ) ? 0 : ap_rollingCounter + 1;
            
        } else if ( rqDirection == "prev" ) { //prev
        
        	ap_rollingCounter = ( ap_rollingCounter == 0 ) ? ap_idleNewsObjList.length - 1 : ap_rollingCounter - 1;
            
        } else {
            
            if ( ap_rollingCounter <= 0 || ap_rollingCounter > ap_idleNewsObjList.length - 1 ) {
            	ap_rollingCounter = 0; //rolling index 초기화
            }
            
        }
        
        var obj = ap_idleNewsObjList[ ap_rollingCounter ]; //출력할 obj 추출
        if (!procXmlNode.isNull(ap_idleNewsObjList[ap_rollingCounter])) {
        
        	hideLayer("message_div_"+ap_posValue);
        	hideLayer("error_div_"+ap_posValue);
        	showLayer("idleUpdateTimeAp");
    		document.getElementById("idleUpdateTimeAp").innerHTML = obj.lastUpdated;
    		
    		var tmpTitle = obj.title;
    		var tmpContent = obj.content;
    		
    		if( obj.imgUrl == "" ) {
    			document.getElementById("ap_dd").setAttribute( "class", "none" );
    			if(tmpTitle.length > 29) tmpTitle = tmpTitle.substring(0,24) + "...";
    			if(tmpContent.length > 75) tmpContent = tmpContent.substring(0,73) + "...";
    		}else{
    			document.getElementById("ap_dd").setAttribute( "class", "" );
        		
        		if(tmpTitle.length > 17) tmpTitle = tmpTitle.substring(0,14) + "...";
    			if(tmpContent.length > 50) tmpContent = tmpContent.substring(0,48) + "...";
        	}
        		 
    		document.getElementById("ap_dd").innerHTML = "<p>"+tmpTitle+"</p><span>"+tmpContent+"</span>";
    		//document.getElementById("ap_dd").setAttribute( "onclick", "openURL('"+obj.link+"');" );
    		document.getElementById("ap_dd").setAttribute( "onclick", "goDailyApp('news_"+ap_rollingCounter+"');" );
    		//document.getElementById("ap_logo").setAttribute( "onclick", "openURL('"+obj.link+"');" );
    		document.getElementById("ap_logo").setAttribute( "onclick", "goDailyApp('news_"+ap_rollingCounter+"');" );    		
        } else {   
            displayIdleNoAp();
        }
    } else {        
    	displayIdleNoAp();
    }
        
}


/**
 * idle no news 상황을 그린다
 * 
 */
function displayIdleNoAp() {
	//con_div_3
	if(document.getElementById("con_div_3").style.display!="block"){
		hideLayer("error_div_"+ap_posValue);
	    document.getElementById("message_div_"+ap_posValue).setAttribute( "onclick", "goDailyApp('news_0');" );
	    document.getElementById("message_div_"+ap_posValue).innerHTML="<table><tr><td>"+GetMessage("No data")+"</td></tr></table>";      
		showLayer("message_div_"+ap_posValue);
	}
}

// ap off
function tabConnectAp(){
	clearInterval(ap_inTurn);
	clearTimeout(ap_goUpdateTimer);
	
	hideLayer("con_div_"+ap_posValue);
	hideLayer("idleUpdateTimeAp");
	hideLayer("error_div_"+ap_posValue);
    document.getElementById("message_div_"+ap_posValue).setAttribute( "onclick", "goDailyApp('setting_0');" );
    document.getElementById("message_div_"+ap_posValue).innerHTML="<table><tr><td>"+GetMessage("Tap to connect")+"</td></tr></table>";      
	showLayer("message_div_"+ap_posValue);
}

/**
 * idle auto scrolling mode change
 * 
 */
function ap_goAutoScroll(item){

	if(ap_inTurn){
		clearInterval(ap_inTurn);
		ap_inTurn = null;
	}

    if(ap_g_scUpdateCheckd == 'on'){
    	//ap_turnSetting();
        if ( item.length > 1 ) ap_inTurn = setInterval( function() { displayIdleAp('next'); } , 5000);
    }else{
    	//ap_noTurnSetting(item);
    }
}

/**
 * idle setting (auto scroll on)
 * 
 */
function ap_turnSetting(){

    var idle_pre = document.getElementById("ap_idleLeftBT");
    var idle_nxt = document.getElementById("ap_idleRightBT");
    idle_pre.style.display = "none";
    idle_nxt.style.display = "none";
}

/**
 * idle setting (auto scroll off)
 * 
 */
function ap_noTurnSetting(item) {
    
    var idle_pre = document.getElementById("ap_idleLeftBT");
    var idle_nxt = document.getElementById("ap_idleRightBT");
    
    idle_pre.style.display = "block";
    idle_nxt.style.display = "block";
}

//auto refresh
function ap_goUpdate(){
	if(ap_goUpdateTimer){
		clearTimeout(ap_goUpdateTimer);
		ap_goUpdateTimer = null;
	}

    var perValue = ap_updateValue;

    if(perValue == "0" || perValue == "" || perValue == null) return;

    // 0시 기준으로 업데이트
    var nowDate = new Date();
    var lastUpdateTime = new Date(getCacheObject("ap_lastUpdateTime"));
    var nPer = Number(perValue);
    var rNow = nPer - ((nowDate.getHours()*60 + nowDate.getMinutes())%nPer);
    var _GUnow = new Date(nowDate.getYear(), nowDate.getMonth(), nowDate.getDate(), nowDate.getHours(), nowDate.getMinutes());
    var _GUlast = new Date(lastUpdateTime.getYear(), lastUpdateTime.getMonth(), lastUpdateTime.getDate(), lastUpdateTime.getHours(), lastUpdateTime.getMinutes());
    var _GUgap = (_GUnow-_GUlast)/(60*1000);
    var _GUlastIn = getCacheObject("ap_lastInterval");
    _GUlastIn = isNaN(_GUlastIn) ? "0" : _GUlastIn;
    if((rNow >= nPer && _GUgap != 0) || (_GUgap>Number(_GUlastIn) && Number(_GUlastIn) > 0)) { // 대기화면에서 활성화됐을경우 추가
        setCacheObject(nowDate.toUTCString(), "ap_lastUpdateTime"); //v0.4 modify
        if (document.getElementById("accesserror").style.display != "block") {
            setCacheObject(nowDate.toUTCString(), "ap_lastUpdateTime");
            loadInfoAlarmSettingValue();
            //getApNewsFeedUrl();
            init_ap(3, "Y");
        }
    }

    setCacheObject(rNow, "ap_lastInterval"); // 대기화면에서 활성화됐을경우 추가    

    ap_goUpdateTimer = setTimeout(ap_goUpdate, rNow * 1000 * 60);
}


/*****************************************************************************************************************************************
 * SCHEDULE
 *****************************************************************************************************************************************/

var calendarObj=null;
var deviceApp = new Array("detail", "today", "allday");

var ro_startTime = 0;
var ro_endTime = 0;
var ro_apm = ""; //notuse

function init_scheduler(){
	//alert("call_scheduler");
	try {
		 calendarObj=bondi.pim.calendar;
	} catch (e) {

	}
	
	reloadSchedule();
	
	var tempDate = new Date();
	var startDate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate(), 0);
	var endDate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate() + 1, 0);
	
	ro_startTime = startDate.getTime();
	ro_endTime = endDate.getTime();
	
	try {
		var calendars = calendarObj.getCalendars();
		// All day Filter 추가 되어야 함..
		//confirm("st1="+startDate+"et="+endDate);
		calendars[0].findEvents(callbackAllday,callbackError, {startTime : startDate, endTime : endDate, allDay:true});
	} 
	catch(e) {
		callbackNoAlldayError();
		// Web Test Temp DATA 사용
		//callbackAllday(tempData(startDate, endDate));
	}
}

//로컬시간으로 AM인지 PM인지 구분함
function getAmPm(hour){

	var tmpHour, tmpApm;

	if(hour == 12){
		tmpApm = " pm";
		tmpHour = hour;
	} else if(hour >  12){
		tmpApm = " pm";
		tmpHour = hour - 12;
	} else {
		tmpApm = " am";
		tmpHour = hour;
	}

	return {"hour":tmpHour, "apm":tmpApm};


}

function callbackError(response){
	
	try {
		 calendarObj=bondi.pim.calendar;
	} catch (e) {

	}
	
	var tempDate = new Date();
	var startDate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate(), 0);
	startDate.setHours(tempDate.getHours());
	startDate.setMinutes(0);
	var endDate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate() + 1, 0);

	ro_startTime = startDate.getTime();
	ro_endTime = endDate.getTime();
	
	try {
		var calendars = calendarObj.getCalendars();
		// All day Filter 추가 되어야 함..
		//confirm("st="+startDate+"et="+endDate);
		calendars[0].findEvents(callbackNoAllday, callbackNoAlldayError, {startTime : startDate, endTime : endDate, allDay:false});
	} 
	catch(e) {
		callbackNoAlldayError();
		// Web Test Temp DATA 사용
		//callbackAllday(tempData(startDate, endDate));
//		window_timeout_alert("Error ::: " + e);
	}
	
	//confirm( "The following error: " +  response + ", occurred findEvents");
	//showLayer("message_div_4");
	//hideLayer("scheduleContent");
}

function callbackNoAlldayError(){
	//confirm( "The following error: " +  response + ", occurred findEvents");
	showLayer("message_div_4");
	hideLayer("scheduleContent");
}

/*
 * all day event 표시
 */
 function replaceQuot(val) {
	var re = /\"/g;
	return val.replace(re,"&quot;");
}

function replaceSlash(val) {
	var re = /\//g;
	return val.replace(re,"\\/");
}
function replaceAll(val,from,to) {
	from = replaceSlash(from);
	var re = eval("/"+from+"/g");
	return val.replace(re,to);
} 
function callbackAllday(response){
	response.sortStartTime();
	
	var responseSize = response.length;
	var allDayHtml = "";
	//alert("respons"+response.length);
	if(responseSize == 0) {
		try {
			 calendarObj=bondi.pim.calendar;
		} catch (e) {
			//callbackNoAlldayError();
		}
		
		var tempDate = new Date();
		var startDate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate(), 0);
		startDate.setHours(tempDate.getHours());
		startDate.setMinutes(0);
		var endDate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate() + 1, 0);
	
		ro_startTime = startDate.getTime();
		ro_endTime = endDate.getTime();
		//confirm("ro_endTime"+ro_endTime);
		//confirm("ro_endTime1"+time_stamp2Date(ro_startTime));
		
		try {
			var calendars = calendarObj.getCalendars();
			// All day Filter 추가 되어야 함..
			calendars[0].findEvents(callbackNoAllday, callbackError, {startTime : startDate, endTime : endDate, allDay:false});
		} 
		catch(e) {
			callbackNoAlldayError();
			// Web Test Temp DATA 사용
			//callbackAllday(tempData(startDate, endDate));
	//		window_timeout_alert("Error ::: " + e);
		}
	} else {
		var existAllday = false;
		
		for(var i=0; i < response.length; i++){
			var startTimeDate = response[i].startTime.getTime();
			var endTimeDate = response[i].endTime.getTime(); 
			var summaryText = "";
			
			if((ro_startTime <= startTimeDate && ro_endTime >= endTimeDate)
					|| (startTimeDate <= ro_startTime && ro_startTime <= endTimeDate)
					|| (startTimeDate <= ro_endTime && ro_endTime <= endTimeDate)){
				existAllday = true;
				
				showLayer("scheduleContent");
				hideLayer("message_div_4");
				summaryText = response[0].summary;
				
				if(summaryText==""|| summaryText ==null){
					
					allDayHtml +=GetMessage("No subject");
				}else{
					
					
					//allDayHtml += "<span class='infoalram_time'>05:00 - 06:00</span>";
					
					summaryText =sliceString(summaryText, 16);
					summaryText =replaceAll(summaryText," ","&nbsp;");
					//summaryText =summaryText+"111111";
					allDayHtml += summaryText;
					
					
					
				}	
				allDayHtml = cutString("data", allDayHtml, 316, 100,"...");
						
					document.getElementById("scheduleContent").innerHTML = allDayHtml;
				//allDayHtml += "<span class='infoalram_time'>"+getScheduleStartFormat(response[0].startTime) + " - " + getScheduleEndFormat(response[0].endTime) + "</span> ";
				//allDayHtml += sliceString(response[0].summary, 15);
				
				
				break;
			}
		}
		
		if(!existAllday){
			try {
				 calendarObj=bondi.pim.calendar;
			} catch (e) {
			}
			
			var tempDate = new Date();
			var startDate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate(), 0);
			startDate.setHours(tempDate.getHours());
			
			startDate.setMinutes(tempDate.getMinutes());
			
			//startDate.setMinutes(tempDate.getHours());
			var endDate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate() + 1, 0);
			
			ro_startTime = startDate.getTime();
			ro_endTime = endDate.getTime();
			
			try {
				var calendars = calendarObj.getCalendars();
				// All day Filter 추가 되어야 함..
				calendars[0].findEvents(callbackNoAllday,callbackError, {startTime : startDate, endTime : endDate, allDay:false});
			} 
			catch(e) {
					callbackNoAlldayError();
					// Web Test Temp DATA 사용
					//callbackNoAllday(tempData(startDate, endDate));
					//		window_timeout_alert("Error ::: " + e);
			}
		}
	} 
	

}

function cutString(className, value, width, subStrlength, endString){

       var orgValueLength = value.length;
       value = value.substr(0, subStrlength);
       
       var divTag = document.createElement("div");
       divTag.id = "divTag";
       divTag.className = className;    
       document.body.appendChild(divTag);

       document.getElementById("divTag").innerHTML = value;
       document.getElementById("scheduleContent").innerHTML = value;
      // alert(document.getElementById("divTag").clientWidth+"==1");
      // alert(document.getElementById("scheduleContent").clientWidth+"==2");
       if(document.getElementById("scheduleContent").clientWidth > width){
             while (document.getElementById("scheduleContent").clientWidth > width) {
                    value = value.substr(0, value.length-1);
                   // confirm(value);
                    document.getElementById("scheduleContent").innerHTML = value;
             }                                       
       }
       
       if(endString && orgValueLength != value.length){
             value = value.substr(0, value.length-1) + endString; 
       }
      // alert(document.getElementById("scheduleContent").clientWidth)
       document.getElementById("scheduleContent").innerHTML ="";
       document.body.removeChild(divTag);      
       
       return value;
}
function tempString(tempName,tempHtmlId,fixedHight){
//alert(tempName+tempHtmlId);
    /*   var orgValueLength = value.length;
       value = value.substr(0, subStrlength);
       
       var divTag = document.createElement("div");
       divTag.id = "divTag";
       divTag.className = className;    
       document.body.appendChild(divTag); */
		var value = tempName;	
       document.getElementById(tempHtmlId).innerHTML = value;
       
       
       //document.getElementById("scheduleContent").innerHTML = value;
      // alert(document.getElementById("divTag").clientWidth+"==1");
      // alert(document.getElementById("scheduleContent").clientWidth+"==2");
      
       if(document.getElementById(tempHtmlId).clientHeight > fixedHight){
       	//alert(tempName+tempHtmlId);
             while (document.getElementById(tempHtmlId).clientHeight > fixedHight) {
                    value = value.substr(0, value.length-2);
                    
                    document.getElementById(tempHtmlId).innerHTML = value+"...";
             }
       value =value+"...";                                             
       }
       
//       if(endString && orgValueLength != value.length){
//             value = value.substr(0, value.length-1) + endString; 
//       }
       document.getElementById(tempHtmlId).innerHTML ="";
       //document.body.removeChild(tempHtmlId);      
       return value;
}




/*
 * all day event 표시
 */
function callbackNoAllday(response){  
	response.sortStartTime();
	
	var responseSize = response.length;

	var allDayHtml = "";
	//alert("respons2"+response.length);
	if(responseSize == 0) {
		showLayer("message_div_4");
		hideLayer("scheduleContent");
	} else {
		//alert(response.length+"===");
		for(var i=0; i < response.length; i++){
			var startTimeDate = response[i].startTime.getTime();
			var endTimeDate = response[i].endTime.getTime(); 
			var summaryText ="";
			
			// 4.30 update : many days schedule is allday.
			var tempDate = new Date();
			var tmpTodayDate = tempDate.getFullYear()+""+((tempDate.getMonth()<10)?"0":"")+""+tempDate.getMonth()+""+tempDate.getDate();
			var tmpStartTimeDate = response[i].startTime.getFullYear()+""+((response[i].startTime.getMonth()<10)?"0":"")+""+response[i].startTime.getMonth()+""+response[i].startTime.getDate();
			var tmpEndTimeDate = response[i].endTime.getFullYear()+""+((response[i].endTime.getMonth()<10)?"0":"")+""+response[i].endTime.getMonth()+""+response[i].endTime.getDate();
			startDate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate(), 0);
			startDate.setHours(tempDate.getHours());
			startDate.setMinutes(tempDate.getMinutes()); //현재시간을 시작
			var tmpEnddate = new Date(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate(), 0);
			tmpEnddate.setHours(tempDate.getHours());
			tmpEnddate.setMinutes(tempDate.getMinutes());
			
			//confirm("Lo="+tmpTodayDate+"Ap"+tmpStartTimeDate);
			
			if(tmpStartTimeDate < tmpTodayDate){
				showLayer("scheduleContent");
				hideLayer("message_div_4");
				summaryText = response[0].summary;
				//alert(getScheduleStartFormat(response[0].startTime)+"==="+getScheduleEndFormat(response[0].endTime));
				if(summaryText==""|| summaryText ==null){
					allDayHtml += "<span class='infoalram_time'> - " + getScheduleEndFormat(response[0].endTime) + "</span> ";
					allDayHtml +=GetMessage("No subject");
				}else{
						summaryText =sliceString(summaryText, 10);
					
						if(tmpTodayDate == tmpEndTimeDate){
							summaryText =sliceString(summaryText, 10);
							allDayHtml += "<span class='infoalram_time'> - " + getScheduleEndFormat(response[0].endTime) + "</span> ";
						//	confirm(time_stamp2Date(tmpEnddate)+"=="+time_stamp2Date(endTimeDate)+"@#$");
							
							if(tmpEnddate>endTimeDate){
								
								//alert("end");
								hideLayer("scheduleContent");
								showLayer("message_div_4");
							}
							summaryText =replaceAll(summaryText," ","&nbsp;");	
						}
						allDayHtml += summaryText;
				}
				allDayHtml = cutString("data", allDayHtml, 316, 100,"...");			
				document.getElementById("scheduleContent").innerHTML = allDayHtml;
				break;
			}else{
				//confirm("r1o="+ro_startTime+"s1t"+startTimeDate);
				if(ro_startTime <= startTimeDate && ro_endTime >= endTimeDate){
					//alert("1");
				}
				if(startTimeDate <= ro_startTime && ro_startTime <= endTimeDate){
					//confirm("r2o="+time_stamp2Date(ro_endTime)+"s2t"+time_stamp2Date(endTimeDate));
					//confirm("r2o="+ro_startTime+"e2t"+time_stamp2Date(ro_endTime));
					//alert("2");
				}
				if(startTimeDate <= ro_endTime && ro_endTime <= endTimeDate){
					//alert("3");
				}
				
				
				if((ro_startTime <= startTimeDate && ro_endTime >= endTimeDate)
						|| (startTimeDate <= ro_startTime && ro_startTime <= endTimeDate)
						|| (startTimeDate <= ro_endTime && ro_endTime <= endTimeDate)){
					existAllday = true;
					
					showLayer("scheduleContent");
					hideLayer("message_div_4");
					
					if(tmpEnddate>endTimeDate){
						if(response.length>1){
							summaryText = response[1].summary;
							 tmpStartTimeDate = response[1].startTime.getFullYear()+""+((response[1].startTime.getMonth()<10)?"0":"")+""+response[1].startTime.getMonth()+""+response[1].startTime.getDate();
							 tmpEndTimeDate = response[1].endTime.getFullYear()+""+((response[1].endTime.getMonth()<10)?"0":"")+""+response[1].endTime.getMonth()+""+response[1].endTime.getDate();
							 if(tmpTodayDate<tmpEndTimeDate){
							 	summaryText =sliceString(summaryText, 10);
							 	allDayHtml += "<span class='infoalram_time'>"+getScheduleStartFormat(response[1].startTime) + " - </span> ";
							 }else{
							 	summaryText =sliceString(summaryText, 6);
								allDayHtml += "<span class='infoalram_time'>"+getScheduleStartFormat(response[1].startTime) + " - " + getScheduleEndFormat(response[1].endTime) + "</span> ";
							 }
							
										
						}else{
							showLayer("scheduleContent");
							hideLayer("message_div_4");
						}
					}else{
						summaryText = response[0].summary;
						tmpStartTimeDate = response[0].startTime.getFullYear()+""+((response[0].startTime.getMonth()<10)?"0":"")+""+response[0].startTime.getMonth()+""+response[0].startTime.getDate();
							 tmpEndTimeDate = response[0].endTime.getFullYear()+""+((response[0].endTime.getMonth()<10)?"0":"")+""+response[0].endTime.getMonth()+""+response[0].endTime.getDate();
							 if(tmpTodayDate<tmpEndTimeDate){
							 	summaryText =sliceString(summaryText, 10);
							 	allDayHtml += "<span class='infoalram_time'>"+getScheduleStartFormat(response[0].startTime) + " - </span> ";
							 }else{
							 	summaryText =sliceString(summaryText, 6);
								allDayHtml += "<span class='infoalram_time'>"+getScheduleStartFormat(response[0].startTime) + " - " + getScheduleEndFormat(response[0].endTime) + "</span> ";
							 }
						
						
					}
					
					if(summaryText==""|| summaryText ==null){
						allDayHtml += GetMessage("No subject");
					}else{
						
						summaryText =replaceAll(summaryText," ","&nbsp;");
						allDayHtml += summaryText;
					}
					allDayHtml = cutString("data", allDayHtml, 316, 100,"...");
					document.getElementById("scheduleContent").innerHTML = allDayHtml;		
					break;
				}
			}
		}
	} 	

}

function getCurrentDateFormat(){
	
	var tomonth = new Array("Jan","Feb","Mar","Apr","May","June","July", "Aug","Sept","Oct","Nov","Dec");
	
	var date = new Date();
	
	var month = date.getMonth();
	var day = date.getDate();

	return day + " " + tomonth[month];
}

function getScheduleStartFormat(date){
	
	var tmpFun, tmpHour, tmpApm;


	tmpFun = getAmPm(date.getHours());
	tmpHour = tmpFun.hour;
	tmpApm = tmpFun.apm;

	return  this.getDateCheck(tmpHour) + ":" +  this.getDateCheck(date.getMinutes()) + tmpApm;
}

function getScheduleEndFormat(date){
	
	var tmpFun, tmpHour, tmpApm;


	tmpFun = getAmPm(date.getHours());
	tmpHour = tmpFun.hour;
	tmpApm = tmpFun.apm;

	return  this.getDateCheck(tmpHour) + ":" +  this.getDateCheck(date.getMinutes()) + tmpApm;
}

function getDateCheck(val){

	if(val < 10){ val = "0" + val;}

	return val
}

/*
 * 표시글자수 제한 
 */
function sliceString(str, sbyte){
		
	var totalByte = 0;
	var resultStr = "";
	var subStr = "";
	/*for(var i=0; ( i < str.length) ; i++){
		subStr=str.charCodeAt(i);
		if(subStr > 128 ){
			totalByte +=  2;
		} else {
			totalByte +=  1;
		}
		if(totalByte > sbyte || totalByte == sbyte ) {
			return str.substring(0,i) + "...";
		}	
	}*/
	//confirm(str);
	return str;
	
}
/*
 * 표시글자수 제한 
 */
function fixString(str, sbyte){
		
	var totalByte = 0;
	var resultStr = "";
	var subStr = "";
	for(var i=0; ( i < str.length) ; i++){
		subStr=str.charCodeAt(i);
		if(subStr > 128 ){
			totalByte +=  2;
		} else {
			totalByte +=  1;
		}
		if(totalByte > sbyte || totalByte == sbyte ) {
			return str.substring(0,i) + "...";
		}	
	}
	//confirm(str);
	return str;
	
}

/*
 * Device Application call
 */
function openDeviceApp(app, id){
	// 수정필요 phone device application 
	try{
		//widget.application.launcher.openCalendarDetailWnd("DayView", "");
		
		goDailyApp("schedule_0");
		/*
		if(deviceApp[0] == app) {
			//widget.application.launcher.OpenCalendarDetailWnd(id);
			widget.application.launcher.openCalendarDetailWnd("DayView", "");
		} else if (deviceApp[1] == app){
			//alert("Call Device Application : " + app);
			widget.application.launcher.openCalendarDetailWnd("DayView", "");
		} else {
			//alert("Call Device Application : " + app);
			widget.application.launcher.openCalendarDetailWnd("DayView", "");
		}
		*/
	} catch (e){
		alert("widget.application.launcher.openCalendarDetailWnd('DayView', '')");
	}
}

/*
 * StrarTime 기준으로  Array sort
 */
Array.prototype.sortStartTime = function(){	
	if( this.length > 1){
		var now = new Date();
		var temp;

		for(var i=this.length-1; i >= 0; i--){
			for(var j=1; j <= i;j++){
				if(this[j-1].startTime.getTime() > this[j].startTime.getTime()){
					temp = this[j-1];
					this[j-1] = this[j];
					this[j] = temp;
				}
			}
		}
	}
}

function showUpdateTime(date)
{   
	var tmpLastTime = date;
	var tmpHour = dFormat.getDateCheck(tmpLastTime.getHours());
	var tmpMin = dFormat.getDateCheck(tmpLastTime.getMinutes());
	var tmpDay = tmpLastTime.getDate();
	var tmpMon = tmpLastTime.getMonth();
	var tmpYear = tmpLastTime.getFullYear();
	tmpMon = tmpMon +1;
	tmpYear = tmpYear+"";

	var tempDate = tmpYear+"/"+tmpMon+"/"+tmpDay;
	var tempTime = tmpHour + ":" + tmpMin;
//alert(tempDate+" "+tempTime);
	var _tmpShowTime = dFormat.getDateFormat( ( 1900 + tmpLastTime.getYear() ) + "/" + ( tmpLastTime.getMonth() + 1 ) + "/" + tmpLastTime.getDate(), tmpLastTime.getHours() + ":" + (tmpLastTime.getMinutes()<10?"0":"") + tmpLastTime.getMinutes() );
//	var _tmpShowTime = dFormat.getDateFormat(tempDate,tempTime);
	
	document.getElementById('idleUpdateTime').innerHTML = _tmpShowTime;
	delete tmpLastTime;
}


//  받아온 weathericon 값을 해당 iconNum 로 변경
function commonIcon(day,iconNum) {
	if(day == 'today'){  // 오늘의 날씨 아이콘 (Idle, Weather 둘다사용)
		if(iconNum == '02' || iconNum == '03' || iconNum == '30')
			return '01';
		else if(iconNum == '08' || iconNum == '31')
			return '07';
		else if(iconNum == '13' || iconNum == '18' || iconNum == '26')
			return '12';
		else if(iconNum == '16')
			return '15';
		else if(iconNum == '20' || iconNum == '22' || iconNum == '23')
			return '19';
		else if(iconNum == '25' || iconNum == '29')
			return '24';
		else if(iconNum == '34')
			return '33';
		else if(iconNum == '36' || iconNum == '38')
			return '35';
		else if(iconNum == '40')
			return '39';
		else if(iconNum == '42')
			return '41';
		else
			return iconNum;
	}else{  // 6일치 아이콘 설정
		if(iconNum == '01' || iconNum == '02' || iconNum == '03' || iconNum == '05' || iconNum == '11' || iconNum == '30' || iconNum == '32' || iconNum == '33' || iconNum == '34' || iconNum == '37' )
			return '01';
		if(iconNum == '04' || iconNum == '06')
			return '02';
		if(iconNum == '07' || iconNum == '08' || iconNum == '31' || iconNum == '35' || iconNum == '36' || iconNum == '38' )
			return '03';
		if(iconNum == '14')
			return '04';
		if(iconNum == '17')
			return '05';
		if(iconNum == '15' || iconNum == '16' || iconNum == '41' || iconNum == '42' )
			return '06';
		if(iconNum == '12' || iconNum == '13' || iconNum == '18' || iconNum == '26' || iconNum == '39' || iconNum == '40' )
			return '07';
		if(iconNum == '19' || iconNum == '20' || iconNum == '22' || iconNum == '23' || iconNum == '43' || iconNum == '44' )
			return '08';
		if(iconNum == '21')
			return '09';
		if(iconNum == '24' || iconNum == '25' || iconNum == '29')
			return '10';
	}
}
���������������DCB:            
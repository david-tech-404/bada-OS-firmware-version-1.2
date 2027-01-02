var g_lang = getLanguage();
var g_lang_URL = getLanguage_URL();

/*************************************************************************************************/
//                              국가별 css 삽입(2009.03.31)                                //
/*************************************************************************************************/
var iniUrl = "./"+g_lang+"/css/common.css";
// 국가별 css load
document.write( '<link href="' + iniUrl + '" type="text/css" rel="stylesheet" />' ) ;

/*************************************************************************************************/
//                              				END  				                             //
/*************************************************************************************************/

var divInitMethod = {idle:'idleLoad',category:'categoryLoad',settingCategory:'settingCategoryLoad',main:'',search:''};
	
//var divWidths = 343;
//var divHeights = 420;

// 팝업창 기본 top margin
var defaultTopMargin = 60;

var PagePerItem=10;
var PageNoPerScreen=4; //2.3 버전은 리스트 4개
var Mcc = "234";
var Mnc = "15";

var g_setLang = "all";
var g_setCategory = "0";

var searchPageNo = 1;           // search 검색 결과 페이지 번호. request url에 페이지 번호 들어감.
var searchPageCount = 0;        // search 결과 갯수
var tmpSearchWord = "";
var categoryPageNo = 1;       // category 결과 페이지 번호.
var categoryPageCount = 0;

var main_topPageNo = 1;       // main 페이지 top 검색 결과 페이지 번호.
var main_topPageCount = 0;

var main_mostPageNo = 1;      // main 페이지 most 검색 결과 페이지 번호.
var main_mostPageCount = 0;

var main_latestPageNo = 1;    // main 페이지 latest 검색 결과 페이지 번호.
var main_latestPageCount = 0;

var selectMainPage;
var ListToMainPage = 4;         // 페이지당 목록 갯수

var pagingState = false;
var listId="";
var ArrListId = {most:"2",top:"3",latest:"4"};

// 조건별 main title 순서
var arrMainTitle = {
	"top":"latest|most",
	"latest":"most|top",
	"most":"top|latest"
};

var mainTitleToMsg = {
	"top":"Top Recommended",
	"latest":"Latest",
	"most":"Most Downloaded"
	
};

var langeSet = new Array(
				   new Array("all","All"),				new Array("en","English"),		new Array("fr","Français"),		
				   new Array("de","Deutsch "),			new Array("it","Italiano"),		new Array("es","Español"),		
				   new Array("pt","Português"), 		new Array("ru","Русский"), 		new Array("uk","Українська"),
				   new Array("nl","Nederlands"),		new Array("pl","Polski"), 		new Array("kk","Қазақстан"),
				   new Array("et","eesti keel"),		new Array("lv","Latviešu"),		new Array("lt","Lietuvių"),	
				   new Array("in","Indonesia"),			new Array("ml","മലയാളം"), 		new Array("vi","tiếng Việt"),
				   new Array("tr","Türkçe"),			new Array("ar","العربية"),  	new Array("th","ภาษาไทย"),
				   new Array("zh","中文"),				new Array("hi","हिन्दी"),			new Array("el","Ελληνικά")
);		

globals.maxWidth = 350;	
globals.maxHeight = 420;

function pageInit(){
   
    var defaultFullHeight = 762;
    
    //기기의 위젯 사이즈를 구한후 스타일에 적용한다.
    setHeaderStyle(
        getWidgetFullmodeSize("hh") - defaultFullHeight,
        getIndicatorColor("r"),
        getIndicatorColor("g"),
        getIndicatorColor("b")
    );
    
    if ( !Notification.isChecked ) {
        Notification.exec( pageInit );
        return;
    }Notification.isEndKeyStatus = false;
    
    setStyleByLanguage();
     
    navi.init('idle');
    resizeWindow('350','420');

    g_setCategory = getPreferenceForKey("category");
    g_setLang = getPreferenceForKey("language");

    if (g_setCategory == null || g_setCategory == undefined || g_setCategory == "") g_setCategory = "0";
    if (g_setLang == null || g_setLang == undefined || g_setLang == "") g_setLang = "all";
     
    navi.go("idle");    
}

function idleLoad(type){
    
    setScroll(false);
  
    //resizeWindow(divWidths['idle'],divHeights['idle']);
	
    document.getElementById("idleSearchWord").value = ""; 
}

function categoryLoad(type){
    
    if(g_setCategory=="0"){
        document.getElementById("categoryImg").innerHTML = '<img src="images/icon/ic_category_smail01.png" />';
        document.getElementById("categoryTitle").innerHTML = '<table><tr><td><div>' + GetMessage("All") + '</td></tr></table>';
    }else if(g_setCategory=="1"){
        document.getElementById("categoryImg").innerHTML = '<img src="images/icon/ic_category_smail02.png" />';
        document.getElementById("categoryTitle").innerHTML = '<table><tr><td><div>' + GetMessage("Weather") + '</td></tr></table>';
    }else if(g_setCategory=="182"){
        document.getElementById("categoryImg").innerHTML = '<img src="images/icon/ic_category_smail03.png" />';
        document.getElementById("categoryTitle").innerHTML = '<table><tr><td><div>' + GetMessage("News") + '</td></tr></table>';
    }else if(g_setCategory=="69"){
        document.getElementById("categoryImg").innerHTML = '<img src="images/icon/ic_category_smail04.png" />';
        document.getElementById("categoryTitle").innerHTML = '<table><tr><td><div>' + GetMessage("Tools") + '</td></tr></table>';
    }else if(g_setCategory=="72"){
        document.getElementById("categoryImg").innerHTML = '<img src="images/icon/ic_category_smail05.png" />';
        document.getElementById("categoryTitle").innerHTML = '<table><tr><td><div>' + GetMessage("Entertainment") + '</td></tr></table>';
    }else if(g_setCategory=="70"){
        document.getElementById("categoryImg").innerHTML = '<img src="images/icon/ic_category_smail06.png" />';
        document.getElementById("categoryTitle").innerHTML = '<table><tr><td><div>' + GetMessage("Search") + '</td></tr></table>';
    }else if(g_setCategory=="68"){
        document.getElementById("categoryImg").innerHTML = '<img src="images/icon/ic_category_smail07.png" />';
        document.getElementById("categoryTitle").innerHTML = '<table><tr><td><div>' + GetMessage("Sport") + '</td></tr></table>';
    }else if(g_setCategory=="181"){
        document.getElementById("categoryImg").innerHTML = '<img src="images/icon/ic_category_smail08.png" />';
        document.getElementById("categoryTitle").innerHTML = '<table><tr><td><div>' + GetMessage("Others") + '</td></tr></table>';
    }
    
	listId ='category';
	requestData();
}

function settingCategoryLoad(type){
}

function selectCategory(categoryId){
    g_setCategory = categoryId;
    setPreferenceForKey(g_setCategory, "category");
    categoryPageNo = 1;
    navi.go("category");
    document.getElementById("categoryList0").innerHTML = "";
    document.getElementById("categoryList").innerHTML = "";
    document.getElementById("categoryTotal").innerHTML = "";
}

function goMain(listName, pageNo) {
    if (globals.isRunning) return;

    if(pageNo == 0)
        main_topPageNo = 1, main_mostPageNo =1,  main_latestPageNo = 1;

    if (getCurrent() == "main" && selectMainPage == listName && !pagingState)return;

    pagingState = false;
    
    if (getCurrent() == "idle") {
        document.getElementById("mainList0").innerHTML = "<li class='first'></li>";
        document.getElementById("mainList0").innerHTML = "";
        navi.go("main");
    }
    
    var arrTitle = arrMainTitle[listName];
    arrTitle = arrTitle.split("|");
    
    // sub main setting
    document.getElementById("main_top").src = "images/icon/ic_"+listName+".png";
    document.getElementById("mainTitleTop").innerHTML = "<table><tr><td>" + GetMessage(mainTitleToMsg[listName]) + "</td></tr></table>";  
            
	listId = listName;
	requestData();
	
}
function gosearchwidthsetFlag(){

	pagingState = false;
	goSearch();
}
function goSearch(){//search
    if (globals.isRunning) return;

    var searchWord = "";

    if(getCurrent() == "idle"){
        searchWord = document.getElementById("idleSearchWord").value;
        document.getElementById("searchWord").value = document.getElementById("idleSearchWord").value;
    }else{
        searchWord = document.getElementById("searchWord").value;
    }
    
    if(searchWord == ""){
    	showRefreshOrNetworkError("blankError");
    	return;
    }
    if(!checkChar(searchWord)){
    	showRefreshOrNetworkError("wordError");
    	return;
    }

    if(!pagingState){
        searchPageNo = 1;
        tmpSearchWord = searchWord;
    } else {
        searchWord = tmpSearchWord;
        document.getElementById("idleSearchWord").value = tmpSearchWord;
        document.getElementById("searchWord").value = tmpSearchWord;
    }

    pagingState = false;

    if (getCurrent() != "search") {
        navi.go("search");
    }
	
	listId ="search";
	requestData();

}

function requestData(){//main
	
	// sim card 정보 확인
    if(!getSimInfo()){
		showRefreshOrNetworkError("msgError");
		return;
	}
	
    if (globals.isRunning) return;

    globals.isRunning = true;
    globals.runningMethod = requestData;
        
    var serviceUrl = "http://widget.samsungmobile.com/openapi/mwidget/content";
    var serviceKey = "LTUzLTQyLTg2LTEwNzU3LTU2MTA0Ni0xMTAtODgtNTc1MC01NjkxMDky";
    
    //var serviceUrl = "http://sta3.widget.samsungmobile.com/openapi/mwidget/content";
    //var serviceKey = "LTUzLTQyLTg2LTEwNzU3LTU2MTA0Ni0xMTAtODgtNTc1MC01NjkxMDky";
     
    var retUrll;
    if (listId == "search") {
        var searchWord = document.getElementById("searchWord").value;
        var pageNo;
        try {
        	pageNo = ( !searchPageNo || searchPageNo < 1 ) ? 1 : searchPageNo;
        } catch (e) {
        	pageNo = 1;
        }
        //retUrl = serviceUrl+"/custom_searchlist2/" + serviceKey + "/" + searchWord + "/" + pageNo + "/guest/sreg/" + Mcc + "/" + Mnc + "/0/" + g_setLang;
        
        //2009.11.24 검색 API 변경
        //custom_searchlist3/{key}/{searchkey}/{page}/{login}/{type}/{mcc}/{mnc}/{cateId}/{language}/{langcode}/{lineno} 
        retUrl = serviceUrl+"/custom_searchlist3/" + serviceKey + "/" + searchWord + "/" + pageNo + "/guest/sreg/" + Mcc + "/" + Mnc + "/0/" + g_setLang + "/" + g_lang_URL + "/" + "4" + "/" + getUniqueVal(); 
        
    } else if (listId == "category") {
                
        //2009.11.24 검색 API 변경
        //g_lang_URL 추가
        retUrl = serviceUrl + "/custom_list3/" + serviceKey + "/4/guest/sreg/" + Mcc + "/" + Mnc + "/" + g_setCategory + "/" + g_setLang + "/" + categoryPageNo + "/" + g_lang_URL + "/" + getUniqueVal();
        
    } else {
        selectMainPage = listId;
        var listName= eval("main_"+listId+"PageNo");
        
        //2009.11.24 검색 API 변경
        //g_lang_URL 추가
        retUrl = serviceUrl + "/custom_list3/" + serviceKey + "/" + ArrListId[listId] +"/guest/sreg/" + Mcc + "/" + Mnc + "/0/" + g_setLang + "/" + listName + "/" + g_lang_URL + "/" + getUniqueVal();
    }
    getXMLHTTPRequest(retUrl,callMe);
}

function callMe(result){//search
    var html = "";
    var currentPage = getCurrent();

    var itemlist = "";
    var itemCount = 0;
    var noDataMsg = "";
    
    if(currentPage == "search"){
        noDataMsg = GetMessage("No Search Results");
    } else {
        noDataMsg = GetMessage("No data to display");
    }
    
    if(result.status == 'ok'){
        
		try{
			itemlist = result.xmldom.getElementsByTagName("item");
			itemCount = result.xmldom.getElementsByTagName('itemlist')[0].getAttribute("itemCount");
		}catch(e){}

        if(itemlist.length > 0){
            var linkURL, title, registerDate, version, newFlag, versionupFlag, background, htmlTmp, fileSize;
            var listNum = 0;
            var categoryListHtml="";
            
            if(currentPage == "search"){
                listNum = (searchPageNo-1)*PageNoPerScreen;
            }else if(currentPage == "category"){
                listNum = (categoryPageNo-1)*ListToMainPage;
            }else{
                listNum = (eval("main_"+selectMainPage+"PageNo")-1)*ListToMainPage;
            }

            var numCount = 0;
            for(var i=0; i<itemlist.length; i++){

                numCount++;
                if(numCount%2 != 1){
                    background = 'class="even"';
                }else{
                    background = '';
                }

                linkURL = itemlist[i].getElementsByTagName("linkUrl")[0].firstChild.data;
                title = itemlist[i].getElementsByTagName("title")[0].firstChild.data.substr(0,20);
                registerDate = convertDate(itemlist[i].getElementsByTagName("registerDate")[0].firstChild.data);

                try {
                    version = itemlist[i].getElementsByTagName("version")[0].firstChild.data;                  
                    newFlag = itemlist[i].getElementsByTagName("newFlag")[0].firstChild.data;
                    versionupFlag = itemlist[i].getElementsByTagName("versionupFlag")[0].firstChild.data;
                    fileSize = itemlist[i].getElementsByTagName("filesize")[0].firstChild.data;                    
                } catch(e) {
                    version = "";
                    newFlag = "0";
                    versionupFlag = "0";
                    fileSize = 0;
                }

                // 위젯제목 1줄처리 (말줄임표 포함 16Byte) 2009-10-28
                if (title.length >= 16) { title = title.substr(0,13) + "..."; }
				
				if (newFlag == "1") title = title + "<img src='images/common/ic_star.png'>";
                if (versionupFlag == "1") version = version + "<img src='images/common/ic_up.png'>";
                //htmlTmp = "	<li class="+background+" onclick=\"openURL('"+linkURL+"')\">" +
                htmlTmp = "	<li "+background+" onclick=\"goDownload('"+fileSize+"','"+linkURL+"')\"><dl>" +
                    "		<dt>"+(numCount+listNum)+". "+title+"</dt>" +
                    "		<dd>"+registerDate+"  Ver "+ version +"</dd>" +
                    "	</dl></li>";
                categoryListHtml=categoryListHtml+htmlTmp;
            }
            for(var i=numCount; i<4; i++) {
                if(i%2 == 1)
                    categoryListHtml += "<li class=\"even\"></li>";
                else 
                    categoryListHtml += "<li></li>";
            }
            html += getPaging(itemCount);
        } else {
            categoryListHtml = "<li class=\"nodata\"><span>" + noDataMsg + "</span></li>";
        }
    } else {
        itemCount = "0";
        categoryListHtml = "<li class=\"nodata\"><span>" + noDataMsg + "</span></li>";
    }
    if(currentPage!="main"){
        document.getElementById(currentPage + "Total").innerHTML = itemCount;
    }
    document.getElementById(currentPage + "List0").innerHTML = categoryListHtml;
    document.getElementById(currentPage + "List").innerHTML = html;
    
	hideRefreshWithDelay(300);
    //resizeMeWithDelay(currentPage,300); // del resize
}

function getPaging(itemCount){
	
	// 결과가 1페이지 이상이 아닌 경우 페이징을 나타내지 않음
	if(getCurrent() == "search"){
		if(itemCount < 5){
    		return "";
		}		
	}else{
		if(itemCount < 5){
			return "";
		}		
	}

    var html = ""
    var runPageNo;
    var runPageCount;

    var maxPage = 0;


    if(getCurrent() == "search"){
        maxPage = Math.ceil(itemCount/PageNoPerScreen);
        runPageNo = searchPageNo;
        searchPageCount = maxPage;


    }else if(getCurrent() == "category"){
        maxPage = Math.ceil(itemCount/ListToMainPage);
        runPageNo = categoryPageNo;
        categoryPageCount = maxPage;


    }else{
        maxPage = Math.ceil(itemCount/ListToMainPage);
        runPageNo = eval("main_"+selectMainPage+"PageNo");
        if(selectMainPage == "top"){
            main_topPageCount = maxPage;

        }else if(selectMainPage == "most"){
            main_mostPageCount = maxPage;

        }else if(selectMainPage == "latest"){
            main_latestPageCount = maxPage;

        }


    }

    var startPage = PageNoPerScreen * Math.floor((runPageNo-1)/PageNoPerScreen)+1;
    var lastPage = Math.min(maxPage, (startPage+PageNoPerScreen-1));

	if(runPageNo > 1){
        html += "<span class=\"arrPrevOn\" onclick=\"movePage('"+getCurrent()+"','prev', " + runPageNo + ");\"></span> ";
    }else{
        html += "<span class=\"arrPrev\" ></span> ";
    }

    html += "<span class=\"number\">"+runPageNo+"</span>";

    if(maxPage > runPageNo){
        html += "<span class=\"arrNextOn\" onclick=\"movePage('"+getCurrent()+"','next', " + runPageNo + ");\"></span>";
    }else{
        html += "<span class=\"arrNext\"></span>";
    }
    
    return html;

}

function checkChar(str) {
    var filter = /\.|\,|\-|\!|\?|\@|\~|_|\\|\/|\&|\"|\'|;|\^|\||\:|\(|\)|<|>|\{|\}|\[|\]|=|€|＄|￡|￥|\%|\*|\+|#|¤|￠|§|º|®|《|》|¡|¿|ⓒ/
    if (filter.test(str) == true) { return false; } else { return true; }
}

function getCurrent() {
    return navi.naviStack[navi.naviStack.length-1];
}

function convertDate(dates) {
    if (dates.length == 10) {
        var dates = new Date(dates);
        var day = dates.getDate();
        var month = dates.getMonth() + 1;

        if (eval(day) < 10) day = "0" + day;
        if (eval(month) < 10) month = "0" + month;

        return day + "," + month + "," + dates.getFullYear();
    } else {	//search 일 경우
        return dates.substr(0, 12).replace(/. /g, ",");
    }
}

function movePage(page,direction,pageNo){
    if (globals.isRunning) return;

    pagingState = true;

    switch(page){

        case "search":
        
            searchPageNo = pageNo;
            if(direction == "prev" && searchPageNo > 1){
                searchPageNo--;
                goSearch();
            }else if(direction == "next" && searchPageNo < searchPageCount){
                searchPageNo++;
                goSearch();
            }
            break;
        case "category":
        
            categoryPageNo = pageNo;
            if(direction == "prev" && categoryPageNo > 1){
                categoryPageNo--;
                categoryLoad();
            }else if(direction == "next" && categoryPageNo < categoryPageCount){
                categoryPageNo++;
                categoryLoad();
            }
            break;
        case "main":
        
            switch(selectMainPage){
                case "top":
                    main_topPageNo = pageNo;
                    if(direction == "prev" && main_topPageNo > 1){
                         main_topPageNo--;
                         goMain(selectMainPage);
                    }else if(direction == "next" && main_topPageNo < main_topPageCount){
                         main_topPageNo++;
                         goMain(selectMainPage);
                    }
                    break;
                case "most":
                    main_mostPageNo = pageNo;
                    if(direction == "prev" && main_mostPageNo > 1){
                          main_mostPageNo--;
                          goMain(selectMainPage);
                    }else if(direction == "next" && main_mostPageNo < main_mostPageCount){
                         main_mostPageNo++;
                         goMain(selectMainPage);
                    }
                    break;
                case "latest":
                    main_latestPageNo = pageNo;
                    if(direction == "prev" && main_latestPageNo > 1){
                          main_latestPageNo--;
                          goMain(selectMainPage);
                    }else if(direction == "next" && main_latestPageNo < main_latestPageCount){
                          main_latestPageNo++;
                          goMain(selectMainPage);
                    }
                    break;
            }
            break;
    }

}

/*
 * 위젯 용량 체크 후 다운로드
 * - 폰의 남은 용량이 위젯용량의 3.5배 이상일 경우에만 다운로드 함. 이하일 경우 경고창 띄우고 다운 받지 않음.
 */
function goDownload(size, url){
    
    if(checkMemory(size)){
        openURL(url);
    }else{
        showRefreshOrNetworkError("sizeError");
    }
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
            [ "notificationNoticeHeader", 77 ],
            [ "notificationUpdateHeader", 77 ]
    ];
    
    for ( var i=0; i<headerEleIdArr.length; i++ ) {
        var headerObj = document.getElementById( headerEleIdArr[i][0] );
        headerObj.style.height = ( headerEleIdArr[i][1] + rqDiffHeight ) + "px";
        headerObj.style.backgroundColor = "rgb(" + rqBgColorR + "," + rqBgColorG + "," + rqBgColorB + ")";
    }
}�����������DCB:            
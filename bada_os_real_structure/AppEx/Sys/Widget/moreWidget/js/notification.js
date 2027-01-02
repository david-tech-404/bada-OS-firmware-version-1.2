
/**
 * notification.js ( 480 * 800 )
 * 
 * Notification Check API 를 호출하여 젯의 공지, 버전업데이트, 만료여부의 정보를 조회하고 각 정보의 노출 여부를
 * 체크하여 실행대기 큐에서 차례대로 정의된 함수를 호출한다.
 * 
 * exec 함수내 모듈 초기화 부분에서의 위젯 아이디, 버전, 언어코드, 체크 API 는 위젯마다 다르게 정의될 수 있다.
 * 각 항목별 호출 함수인 showNotifyPopup, showVersionPopup, showExpirePopup 는 노출 팝업 디자인이나
 * 위젯 특성에 따라 다르게 구현해야 한다.
 * 
 * moduleUseFlag 변수를 false 로 설정할 경우 서버와 통신하지 않고 바로 인자로 받은 forwardFunc 가 호출되며
 * isCheckNotify, isCheckVersion, isCheckExpire 값을 조정하여 각 항목별 체크 여부를 제어 할수 있다.
 *  
 */
var Notification = {
    
    notiVersion : "4.02", //노티 버전
    
    moduleUseFlag : true, //모듈 사용 여부
    isCheckNotify : true, //notify 체크 여부
    isCheckVersion : true, //version 체크 여부
    isCheckExpire : true, //expire 체크 여부
    refreshUseFlag : false, //refresh 사용 여부
    
    isEndKeyStatus : true, //EndKey 이벤트 활성화 여부
    isChecked : false,
    isCancel : false,
    bakRefreshCancelEvent : null, //refresh cancel btn event 임시 저장소
    

    widgetID : "", //Widget ID
    widgetName : "MORE Widgets", //Widget Name
    widgetversion : "", //Widget version
    widgetLanguage : "", //Widget Language
    widgetMccMnc : "", //Widget Mcc Mnc
    
    checkURL : "", //Check URL
    checkKey : "LTUzLTQyLTg2LTEwNzU3LTU2MTA0Ni0xMTAtODgtNTc1MC01NjkxMDky", //Check Key
    checkLogin : "guest", //Check Login
    
    forwardFunc : null, //처리완료시 호출될 함수
    isNetwork : false, // 네트웍 사용 여부
    request : null, // request
    requestTimer : null, //request timer
    requestTimeoutSec : 90, //request timeout sec
    xmlDom : null, // xml dom
    
    execIndex : 0, //큐 index
    execList : new Array(), //실행 함수 큐
    
    periodKey : "KEY_NOTI_PERIOD",
    periodValue : "",
    
    expiredKey : "KEY_NOTI_EXPIRE",
    expiredContents : "",
    
    userAgentKey : "KEY_NOTI_USER_AGENT",
    userAgent : "", //User Agent
    
        
    notify : { //notify 정보 
        func : "showNotifyPopup", version : "", url : "", description : "",
        popTitle : "", popBtnOk : "", popBtnCancel : "", popDetail : ""
    },
    
    version : { //version 정보
        func : "showVersionPopup", version : "", url : "", description : "",
        popTitle : "", popBtnOk : "", popBtnCancel : "", popDetail : ""
    },
    
    expire : { //expire 정보
        func : "showExpirePopup", version : "", url : "", description : "",
        popTitle : "", popBtnOk : "", popBtnCancel : "", popDetail : ""
    },
    
    popupSize : { //팝업별 사이즈
        loading : { width : 350, height : 420 },
        notify : { width : 480, height : 800 },
        version : { width : 480, height : 800 },
        expire : { width : 350, height : 420 }
    },
    
    imageBasePath : "images/notification",
    
    preloadImageSrcArr : new Array(
        "bg_blank.png",
        "bg_header.png",
        "bg_softkey_off.png",
        "bg_softkey1_on.png",
        "bg_softkey2_on.png",
        "bg_top.png"
    ),
    
    
    /**
     * 이미지 캐싱
     */
    preloadImage : function () {
        for ( var i=0; i<this.preloadImageSrcArr.length; i++ ) {
            ( new Image() ).src = this.imageBasePath + "/" + this.preloadImageSrcArr[i];
        }
    },
    
    /**
     * 모듈 실행
     * 
     * @param forwardFunc 처리완료시 호출될 함수
     */
    exec : function ( forwardFunc ) {

        if ( this.isChecked ) {
            forwardFunc.call();
            return;
        }
        
        this.setNotiClose();
        
        this.isChecked = true;
        
        this.userAgent = this.getPreferenceForKey( this.userAgentKey ); //User Agent
        
        this.periodValue = this.getPreferenceForKey( this.periodKey ); //제한 기간
        
        if ( this.periodValue && this.periodValue != "" ) {
            
            if ( this.periodValue == "-1" ) { //실행 안함
                if ( this.checkExpired() ) { //만료된 위젯이라면 만료 팝업
                    this.showExpirePopup();
                    return;
                }
                forwardFunc.call();    
                return;
            }
            
            if ( this.periodValue != "0" ) { // "0" 이라면 무조건 실행
                this.periodValue = new Date( this.periodValue );
                if ( this.periodValue > (new Date()) ) { //제한 기간이 지나지 않았다면 실행 안함
                    if ( this.checkExpired() ) { //만료된 위젯이라면 만료 팝업
                        this.showExpirePopup();
                        return;
                    }
                    forwardFunc.call();
                    return; 
                }
            }
        }
        
        
        this.setPreferenceForKey( "", this.expiredKey ); //period 통과하면 무조건 expired 값 비워서 위젯 정상화 시킴
        
        
        this.execIndex = 0;
        this.execList = new Array();
        this.forwardFunc = forwardFunc;
        this.widgetMccMnc = this.getSimInfo();
        
        /*
         * init 모듈내 변수에 각 값들을 세팅한다.
         */
        this.widgetID = WidgetConfig.WidgetID;
        this.widgetversion = WidgetConfig.Version;
        this.widgetLanguage = getLanguage();
        this.checkURL = WidgetConfig.VersionChkAPI;
        this.checkURL += "/" + this.checkKey;
        this.checkURL += "/" + this.checkLogin;
        this.checkURL += "/" + this.widgetID;
        this.checkURL += "/" + this.widgetversion;
        this.checkURL += "/" + this.widgetMccMnc;
        this.checkURL += "/" + this.widgetLanguage;
        
        //this.checkURL = "http://sta3.widget.samsungmobile.com/openapi/mwidget/content/wgt_notify/LTUzLTQyLTg2LTEwNzU3LTU2MTA0Ni0xMTAtODgtNTc1MC01NjkxMDky/guest/TEST_________________001/0.01/000000/en";
        //this.checkURL = "http://localhost:8080/xml_data/test.xml";
        //this.checkURL = "http://widget.samsungmobile.com/openapi/mwidget/content/wgt_notify/LTUzLTQyLTg2LTEwNzU3LTU2MTA0Ni0xMTAtODgtNTc1MC01NjkxMDky/guest/TESTESTESTESTESTEST/0.04/000000/en";
        
        this.preloadImage();
        
        /*
         * 체크 API 호출
         * 모듈 사용 여부가 false 라면 바로 forward 함수를 실행
         */
        if ( this.moduleUseFlag ) {
            
            this.showBlankLayer();
            
            if ( this.refreshUseFlag ) this.showRefresh();
            
            try {
            	this.isNetwork = window.widget.sysInfo.network.getIsNetworkAvailable();
            } catch (e) {
            	this.isNetwork = true;
            }
            if ( !this.isNetwork ) {
				this.accessError();
                return;
            }
                    
            this.request = this.getXMLHttpRequest();
            if ( this.request ) {
                try {
                    
                    this.requestTimer = setTimeout( function() { Notification.timeOut(Notification.request); }, this.requestTimeoutSec * 1000 );
                    
                    this.request.open('GET', this.checkURL, true);
                    this.request.onreadystatechange = function() { Notification.onChange( Notification.request ); };
                    this.request.send(null);
			                	
                } catch (e) {
                	this.networkError();
                	return;
                }
            } else {
            	this.networkError();
            	return;
            }
            
            
        } else {
            this.forwardFunc();
        }
    },
    
    
    /**
     * on change
     * 
     * @param req request
     */
    onChange : function ( req ) {
        
        if ( req.readyState <= 0 ) { // network error
            
            this.networkError();
            
        } else if ( req.readyState > 0 && req.readyState < 4 ) { // 1 ~ 3 loading
        
            
        } else if ( req.readyState == 4 ) { // 4 success
            
            if ( req.status == 200 ) {
                
                this.xmlDom = this.getTextToXmlDOM( req.responseText );
                try {
                    this.request.abort();
                } catch ( e ) { }
                this.checkProc( this.xmlDom );
                
            } else {
                
                this.networkError();
                
            }   
        }
    },
	
	
    /**
     * 체크 로직 수행
     * 
     * @param xmlDom XML DOM
     */
    checkProc : function ( xmlDom ) {
        
        Notification.hideRefresh();
        
        if ( xmlDom ) {
            
            
            try {
                var domBody = xmlDom.getElementsByTagName("rsp"); //root
                if ( domBody && domBody.length > 0 ) {
                    
                    var ua = Notification.getAttributeValue( domBody.item( 0 ).getAttributeNode("ua") ); //user agent
                    if ( ua && ua != "" ) {
                        Notification.userAgent = ua;
                        Notification.setPreferenceForKey( Notification.userAgent, Notification.userAgentKey );
                    }
                    
                    var rspPeriod = Notification.getAttributeValue( domBody.item( 0 ).getAttributeNode("period") ); //period attribute
                    if ( rspPeriod && rspPeriod != "" ) {
                        
                        if ( rspPeriod == "-1" ) { //더이상 노티를 사용하지 않음
                            Notification.periodValue = "-1";
                            Notification.setPreferenceForKey( Notification.periodValue, Notification.periodKey );
                            Notification.xmlError();
                            return;
                        } else if ( rspPeriod == "0" ) { //항상 호출
                            Notification.periodValue = "0";
                            Notification.setPreferenceForKey( Notification.periodValue, Notification.periodKey );
                        } else { //지정 시간까지 호출 하지 않음
                            var saveDate = new Date();
                            saveDate.setSeconds( saveDate.getSeconds() + Number( rspPeriod ) ); //period 갱신
                            Notification.periodValue = saveDate;
                            Notification.setPreferenceForKey( Notification.periodValue, Notification.periodKey );
                        }
                    }
                } else {
                    Notification.xmlError(); //xml body 가 없다면 에러 처리
                    return;
                }
            } catch (e) {
                Notification.xmlError(); //예외 발생시 에러 처리
                return;
            }
            
            
            
            var itemList = xmlDom.getElementsByTagName("item");
            
            if ( itemList && itemList.length > 0 ) {
                
                var checkTypeList = new Array();
                if ( Notification.isCheckNotify ) checkTypeList.push( "notify" );
                if ( Notification.isCheckVersion ) checkTypeList.push( "version" );
                if ( Notification.isCheckExpire ) checkTypeList.push( "expire" );
                
                for ( var i=0; i<itemList.length; i++ ) {
                    
                    var dom = itemList.item( i );
                    
                    if ( dom ) {
                        
                        var itemType = Notification.getAttributeValue( dom.getAttributeNode("type") ).toLowerCase();
                        var itemUseFlag = Notification.getAttributeValue( dom.getAttributeNode("useFlag") ).toLowerCase();
                        
                        var version = "";
                        var url = "";
                        var description = "";
                        var popTitle = "";
                        var popBtnOk = "";
                        var popBtnCancel = "";
                        var popDetail = "";
                        
                        if (itemUseFlag == "yes") {
                            version = Notification.getNodeValue( dom.getElementsByTagName("version") );
                            url = Notification.getNodeValue( dom.getElementsByTagName("url") );
                            description = Notification.getNodeValue( dom.getElementsByTagName("description") );
                            popTitle = Notification.getNodeValue( dom.getElementsByTagName("PopTitle") );
                            popBtnOk = Notification.getNodeValue( dom.getElementsByTagName("PopBtnOk") );
                            popBtnCancel = Notification.getNodeValue( dom.getElementsByTagName("PopBtnCancle") );
                            popDetail = Notification.getNodeValue( dom.getElementsByTagName("PopDetail") );
                        }
                        
                        var isCheck = false;
                        for ( var k=0; k<checkTypeList.length; k++ ) {
                            if ( checkTypeList[ k ] == itemType ) isCheck = true;
                        }
                        
                        if ( itemUseFlag == "yes" && isCheck && itemType == "expire" ) { //expire 정보가 존재하면
                            Notification.setPreferenceForKey( description, Notification.expiredKey );
                        } else {
                            Notification.setPreferenceForKey( "", Notification.expiredKey ); //없다면 키 비움
                        }
                        
                        
                        if ( itemUseFlag == "yes" && isCheck ) {
                            Notification[ itemType ].version = version;
                            Notification[ itemType ].url = url;
                            Notification[ itemType ].description = description;
                            Notification[ itemType ].popTitle = popTitle;
                            Notification[ itemType ].popBtnOk = popBtnOk;
                            Notification[ itemType ].popBtnCancel = popBtnCancel;
                            Notification[ itemType ].popDetail = popDetail;
                            Notification.execList.push( Notification[ itemType ].func );
                        }
                    }
                }
            }
            
            Notification.execList.push( "forwardFunc" );
            Notification.next();
            
        } else {
            
            Notification.xmlError();
            
        }
        
        Notification.killTimer();
        
    },
    
    
    /**
     * 타임아웃 타이머를 제거한다.
     * 
     */
    killTimer : function () {
       try {
           clearTimeout( this.requestTimer );
           this.requestTimer = null;
       } catch (e) { } 
    },
    
    
    /**
     * 정해진 타임아웃 시간후 호출
     * 정책에 따라 다르게 구현될수 있음
     * 
     */
	timeOut : function ( req ) {

	    // request time out handling..
	    this.networkError();

	},
    
    
    /**
     * 실행 큐에서 차례대로 호출
     * 
     */
    next : function () {
        if ( !this.isCancel && this.execList[ this.execIndex ] && this.execList[ this.execIndex ] != "" ) {
            if ( this.execList[ this.execIndex ] == "forwardFunc" ) this.hideBlankLayer();
            this[ this.execList[ this.execIndex++ ] ]();
        }
    },
    
    
    /**
     * get xml node value
     * 
     * @param node xml node
     * @return node value
     */
    getNodeValue : function ( node ) {
        try {
            return node.item(0).firstChild.nodeValue;
        } catch (e) {
            return "";
        }
    },


    /**
     * get xml attribute value
     * 
     * @param attribute xml attribute
     * @return attribute value
     */
    getAttributeValue : function ( attribute ) {
        try {
            return attribute.value;
        } catch (e) {
            return "";
        }
    },
    
    
    /**
     * XMLHttpRequest 반환
     * 
     * @return XMLHttpRequest
     */
    getXMLHttpRequest : function () {
    	var reqObj = null;
    	if (window.ActiveXObject) {
    		try {
    			reqObj = new ActiveXObject("Msxml2.XMLHTTP");
    			if ( !reqObj ) throw new Error();
    		} catch(e) {
    			try {
    				reqObj = new ActiveXObject("Microsoft.XMLHTTP");
    				if ( !reqObj ) throw new Error();
    			} catch(e1) {
    				try {
    					reqObj = new XMLHttpRequest();
    					if ( !reqObj ) throw new Error();
    				} catch (e2) { }
    			}
    		}
    	} else if (window.XMLHttpRequest) {
    		reqObj = new XMLHttpRequest();
    	}
    	return reqObj;
    },
    
    
    /**
     * TEXT to XML
     * 
     * @param textVal TEXT
     * @return XMLDOM
     */
	getTextToXmlDOM : function ( textVal ) {
		var xmlDoc = null;
		try{
			if ( window.DOMParser ) {
				var parser = new DOMParser();
				xmlDoc= parser.parseFromString( textVal, "text/xml" );
			} else if( window.ActiveXObject ) {
				xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
				xmlDoc.async = "false";
				xmlDoc.loadXML( textVal );
			}
		} catch(e){
		    
		}
		return xmlDoc;
	},
	
	
	/**
	 * MCC MNC 값 6자리 반환
	 * 
	 * @return MccMnc
	 */
	getSimInfo : function () {
	    try {
	        var val = widget.sysInfo.SIM.getMccMnc();
	        if ( val || val.length == 6 ) {
	            return val;
	        } else {
	            throw new Error();
	        }
	    } catch (e) {
	    	return "000000";
	    }
	},
	
	
	/**
	 * setPreferenceForKey
	 * 
	 * @param value 값
	 * @param varName 키
	 */
	setPreferenceForKey : function ( value, varName ) {
    	try {
    		widget.setPreferenceForKey(value, varName);
    	} catch(e) {}
	},
	
	/**
	 * getPreferenceForKey
	 * 
	 * @param varName 키
	 * @return 값
	 */
	getPreferenceForKey : function ( varName ) {
    	try {
    		return widget.preferenceForKey(varName);
    	} catch(e) {
    		return null;
    	}
	},
	
	
	/**
	 * 다국어 메세지
	 * 
	 * @param msgCode 메시지 코드
	 * @return msg 다국어 메세지
	 */
	getMessage : function ( msgCode ) {
	    
	    try {
	        
    	    switch ( msgCode ) {
    	        
    	        case "Checking the updates" :
    	            switch ( this.widgetLanguage ) {
    	                case "en" : return "Loading..."; //English
    	                case "af" : return "Laai..."; //Afrikaans
    	                case "sq" : return "Po ngarkoj..."; //Albanian
                		case "ar" : return "...جاري التحميل"; //Arabic
                		case "hy" : return "Բեռնում է..."; //Armenian
                		case "az" : return "Yüklənir..."; //Azerbaijani
                		case "eu" : return "Kargatzen..."; //Basque
                		case "bn" : return "লোডিং..."; //Bengali
                		case "ptb" : return "Carregando..."; //Brazilian
                		case "bg" : return "Зареждане"; //Bulgarian
                		case "ca" : return "Carregant..."; //Catalan
                		case "cn" : return "载入中..."; //China(간체)
                		case "zh-CHS" : return "载入中..."; //China(간체)
                		case "zh-CHT" : return "載入中..."; //China(번체)
                		case "zh-HK" : return "載入中..."; //China(번체)
                		case "zh-TW" : return "載入中..."; //China(번체)
                		case "hr" : return "Učitavanje..."; //Croatian
                		case "cs" : return "Nahrávám..."; //Czech
                		case "da" : return "Indlæser data"; //Danish
                		case "nl" : return "Laden..."; //Dutch
                		case "et" : return "Laadimine..."; //Estonian
                		case "fa" : return "...در حال دانلود"; //Farsi
                		case "fi" : return "Ladataan..."; //Finnish
                		case "fr" : return "Chargement..."; //French
                		case "gl" : return "Cargando..."; //Galician
                		case "ka" : return "იტვირთება..."; //Georgian
                		case "de" : return "Ladevorgang läuft"; //German
                		case "el" : return "Φόρτωση"; //Greek
                		case "gu" : return "લોડિંગ..."; //Gujarati
                		case "ha" : return "Yana budewa"; //Hausa
                		case "he" : return "...טוען"; //Hebrew
                		case "hi" : return "लोड हो रहा..."; //Hindi
                		case "hu" : return "Betöltés"; //Hungarian
                		case "is" : return "Hleð..."; //Icelandic
                		case "ig" : return "Ntinye"; //Igbo
                		case "id" : return "Meloading..."; //Indonesian
                		case "ga" : return "Ag lódáil..."; //Irish
                		case "it" : return "Caricamento"; //Italian
                		case "kn" : return "ಲೋಡಿಂಗ್..."; //Kannada
                		case "kk" : return "Жазылуда..."; //Kazakh
                		case "kz" : return "Жаңартуларды<br/>тексеру"; //Kazakh //번역문구가 없어 기존 checking the update 유지.. 번역 받아야함
                		case "lv" : return "Ielādē..."; //Latvian
                		case "lt" : return "Įkeliama"; //Lithuanian
                		case "mk" : return "Активирање..."; //Macedonian
                		case "ms" : return "Memuat turun..."; //Malay
                		case "ml" : return "ലോഡ്‌ ചെയ്യുന്നു..."; //Malayalam
                		case "mt" : return "Qed jillowdja..."; //Maltese
                		case "mr" : return "लोड होत आहे..."; //Marathi
                		case "no" : return "Åpner..."; //Norwegian
                		case "pa" : return "ਅਪਡੇਟਸ ਦੀ ਜਾਂਚ ਕਰ ਰਿਹਾ"; //Panjabi //번역문구가 없어 기존 checking the update 유지.. 번역 받아야함
                		case "pl" : return "Ładuję..."; //Polish
                		case "pt" : return "A carregar"; //Portuguese
                		case "ro" : return "Încărcare"; //Romanian
                		case "ru" : return "Загрузка..."; //Russian
                		case "st" : return "Laisa..."; //Sesotho
                		case "sr" : return "Učitavanje..."; //Serbian
                		case "sk" : return "Načítava sa..."; //Slovakian
                		case "sl" : return "Nalaganje"; //Slovenian
                		case "es" : return "Cargando..."; //Spanish
                		case "sw" : return "Inajaza..."; //Swahili
                		case "sv" : return "Laddar..."; //Swedish
                		case "ta" : return "லோடிங்..."; //Tamil
                		case "te" : return "లోడ్ అవుతోంది..."; //Telugu
                		case "th" : return "กำลัง​โหลด..."; //Thai
                		case "tr" : return "Yükleniyor..."; //Turkish
                		case "ur" : return "...لوڈنگ"; //Urdu
                		case "uk" : return "Завантаження..."; //Ukrainian
                		case "ua" : return "Завантаження..."; //Ukrainian
                		case "vi" : return "Đang nạp ..."; //Vietnamese
                		case "xh" : return "Kufakwa iinkcukacha..."; //Xhosa
                		case "yo" : return "Loading..."; //Yoruba
                		case "zu" : return "Iyalayisha..."; //Zulu
                		default : return "Loading...";
                	}
                	break;
                default : return msgCode;
                
    	    }
    	    
	    } catch ( e ) {
	        
	        return "";
	    }	    
	    
	},
    
    
    
    /**
     * Network Error
     * 
     */
    networkError : function () {
        
        if ( !this.isCancel ) {
            try {
                this.request.abort();
            } catch ( e ) { }
            this.killTimer();
            this.hideRefresh();
            this.hideBlankLayer();
            this.forwardFunc();
        }
        return;
    },
    
    
    /**
     * Access Error
     * 
     */
    accessError : function () {
        
        if ( !this.isCancel ) {
            try {
                this.request.abort();            	
            } catch (e) { }
            this.request = null;
            this.killTimer();
            this.hideRefresh();
            this.hideBlankLayer();
            this.forwardFunc();
        }
        return;
     },
     
    /**
     * XML Error
     * 
     */
    xmlError : function () {
        
        if ( !this.isCancel ) {
            try {
                this.request.abort();
            } catch ( e ) { }
            this.killTimer();
            this.hideRefresh();
            this.hideBlankLayer();
            this.forwardFunc();
        }
        return;
    },
    
    /**
     * refresh 팝업 출력
     */
    showRefresh : function () {
        resizeWindow( this.popupSize.loading.width, this.popupSize.loading.height );
        var loadingContents = document.getElementById( "notificetionLoadingContents" );
        if ( loadingContents ) loadingContents.innerHTML = this.getMessage( "Checking the updates" );
        var popObj = document.getElementById( "notification_loading_pop" );
        if ( popObj ) popObj.style.display = "block";
    },
    
    /**
     * refresh 팝업 숨김
     */
    hideRefresh : function () {
        var obj = document.getElementById( "notification_loading_pop" );
        if ( obj ) obj.style.display = "none";
    },
	
	/**
	 * notify 팝업 출력
	 */
    showNotifyPopup : function () {
        document.getElementById( "notificationNoticeTitle" ).innerHTML = this.widgetName;
        document.getElementById( "notificationNoticeContents" ).innerHTML = this.notify.description + "&nbsp;<span id=\"notificationNoticeDetails\" onclick=\"openURL('" + this.notify.url + "')\">" + this.notify.popDetail + "</span>";
        //document.getElementById( "notificationNoticeDetails" ).innerHTML = "<a onclick=\"openURL('" + this.notify.url + "')\">" + this.notify.popDetail + "</a>";
        //document.getElementById( "notificationNoticeBtnOk" ).innerHTML = this.notify.popBtnOk;
        resizeWindow( this.popupSize.notify.width, this.popupSize.notify.height );
        document.getElementById( "notification_notice_pop" ).style.display = "block";
    },
    
    /**
     * notify 팝업 OK 버튼 클릭
     */
    okNotifyPopup : function () {
        document.getElementById( "notification_notice_pop" ).style.display = "none";
        this.next(); // next step
    },
    
    /**
     * version update 팝업 출력
     */
    showVersionPopup : function () {
        document.getElementById( "notificationUpdateTitle" ).innerHTML = this.widgetName;
        document.getElementById( "notificationUpdateContents" ).innerHTML = this.version.description;
        //document.getElementById( "notificationUpdateBtnOk" ).innerHTML = this.version.popBtnOk;
        //document.getElementById( "notificationUpdateBtnCancel" ).innerHTML = this.version.popBtnCancel;
        resizeWindow( this.popupSize.version.width, this.popupSize.version.height );
        document.getElementById( "notification_update_pop" ).style.display = "block";
    },

    /**
     * version update 팝업 OK 버튼
     */
    okVersionPopup : function () {
        openURL( this.version.url );
    },

    /**
     * version update 팝업 Cancel 버튼
     */
    cancelVersionPopup : function () {
        document.getElementById( "notification_update_pop" ).style.display = "none";
        this.next(); // next step
    },
    
    /**
     * expire 팝업 출력
     */
    showExpirePopup : function () {
        document.getElementById( "notificationExpireContents" ).innerHTML = this.expire.description;
        resizeWindow( this.popupSize.expire.width, this.popupSize.expire.height );
        document.getElementById( "notification_expire_pop" ).style.width = ( this.popupSize.expire.width - 20 - 4 ) + "px"; //너비-여백-외곽선
        document.getElementById( "notification_expire_pop" ).style.height = ( this.popupSize.expire.height - 24 - 4 ) + "px"; //높이-여백-외곽선
        document.getElementById( "notification_expire_pop" ).style.display = "block";
    },
    
    
    /**
     * 저장된 expired 이력이 있다면 값 세팅
     * 
     * @return expired 이력 여부
     */
    checkExpired : function() {
        
        try {
            
            this.expiredContents = this.getPreferenceForKey( this.expiredKey ); //Expired 이력
                
            if ( this.expiredContents && this.expiredContents != "" ) { //노티 실행 제한 중이지만, Expired 이력이 있다면 Expired 팝업 실행
                this.expire.description = this.expiredContents; //저장된 만료 메세지 세팅
                return true;
            } else{
                return false;
            }
        } catch(e) {
            return false;
        }
    },
    
    
    /**
     * Blank Layer 활성화
     * 
     */
    showBlankLayer : function () {
        
        try {
            document.getElementById( "notification_blankLayer" ).style.display = "block";
        } catch(e) { }
        
    },
    
    /**
     * Blank Layer 숨김
     * 
     */
    hideBlankLayer : function () {
        
        try {
            document.getElementById( "notification_blankLayer" ).style.display = "none";
        } catch(e) { }
        
    },
    
    
    /**
     * User Agent 값을 반환
     * 
     * 
     * @return userAgent
     */
    getUserAgent : function () {
        
        try {
            if ( this.userAgent && this.userAgent != "" ) {
                
                //return this.userAgent.replace(/^\s+|\s+$/g, "").replace( /^Samsung-/g, "Samsung " ); //야후에서 요청한 형식;
                return this.userAgent;
                
            } else {
                return "";
            }
        } catch(e) {
            return "";
        }
        
    },
    
    
    
    /**
     * 기기의 endkey 이벤트 리스너 지정
     * 
     */
    setNotiClose : function () {
        try{
            if(widget.addEventListener) {
               widget.addEventListener( "widgetendkey", Notification.execNotiClose, false );
            }
        } catch(e) { }
    },
    
    
    /**
     * endkey 이벤트 발생시 콜백
     * 
     */
    execNotiClose : function () {
        
        try {
            
            if ( Notification.isEndKeyStatus ) {
                
                try {
                    Notification.request.abort();
                } catch ( e ) { }
                
                Notification.killTimer();
                Notification.hideRefresh();
                
                document.getElementById( "notification_notice_pop" ).style.display = "none";
                document.getElementById( "notification_update_pop" ).style.display = "none";
                
                if ( Notification.checkExpired() ) { //만료된 위젯이라면 만료 팝업
                    if ( Notification.refreshUseFlag ) Notification.showRefresh();
                    Notification.showExpirePopup();
                    return;
                }
                
                Notification.hideBlankLayer();
                Notification.forwardFunc.call();
                
            }
            
        } catch(e) {
            
        }
        
    }
    
	
}







�������������DCB:   o     

  
function $( ele )	{	return document.getElementById( ele ) ;	}
var REQUEST_MAX_COUNT = 16;
var USER_PHOTO_HEIGHT = 82;
var USER_PHOTO_WIDTH = 82;
var PHOTO_HEIGHT = 72;
var PHOTO_WIDTH = 99;
var MODEL_CODE = null;
var MODEL_VERSION = null;

var g_callNewsFeedIsRunning = false;
var g_timeZone="";
var g_newsFeedNext="";
var g_newsFeedCommentCount=0;
var g_scrollPosition="";
var g_commentScrollPosition="";
var g_bAnimatingRefresh = false ;
var g_bAutoRefreshing = false ;
var g_bNoSimCard = false ;
var g_Mcc = null;

var g_popUpObj = null;

var g_refreshSetting = '0' ;
var g_lastUpdateTime = "" ;
var g_refreshSettingSelect = '0' ;
var g_updateTimer = null ;
var g_currentDirection = -1;


var g_PORTRAIT = -1;
var g_LANDSCAPE = 1;
var g_loadingAnimationTimer = null;
var g_animationImageIndex = 0;
var g_commentLoadingAnimationTimer = null;
var g_commentAnimationImageIndex = 0;
var g_refreshAnimationTimer = null;
var g_refreshAnimationImageIndex = 0;
var g_facebookChecked = true;
var g_myspaceChecked = true;
var g_twitterChecked = true;
var g_firstPageInit = null;   
var g_showMoreFlag=0;
var g_commentShowMoreFlag=0;
var g_commentActorID="";
var g_commentID="";
var g_commentSubID="";
var g_commentType="";
var g_commentName="";
var g_commentSP="";
var g_commentCount=0;
var g_retweetID="";
var g_activityNumber = -1;			
var g_aSP="";
var g_aActTime="";
var g_aIconURL="";
var g_aCommentsCount="";
var g_aContent="";
var g_aDisplayName="";
var g_aProfilePhotoURL="";
var g_aAttachAlbumID="";
var g_aAttachAlbumName="";
var g_aPropertyName1="";
var g_aPropertyText1="";
var g_aPropertyName2="";
var g_aPropertyText2="";
var g_aAttachType="";
var g_aAttachName="";
var g_aCaption="";
var g_aDescription="";
var g_aMediaHref="";
var g_aMediaType="";
var g_aMediaSrc="";
var g_aThumbnailURL="";
var g_aApplicationName="";
var g_aActorID="";
var g_aActorType="";
var g_aID="";
var g_aForwardable="";
var g_aCommentable="";
var g_aCommentTargetID="";
var g_aCommentType="";
var g_aNoteID="";
var g_commentListCount=0;
var g_commentListHtml="";
var g_newsFeedCount=0;
var g_NewsFeedStartContext="";
var g_CommentStartContext="";
var g_html="";

var g_lastestNewsFeedCount=0;

var g_fbActivityID="";
var g_msActivityID="";
var g_twActivityID="";
var g_tmpfbActivityID="";
var g_tmpmsActivityID="";
var g_tmptwActivityID="";
var g_fbNewsFeedFlag=0;
var g_msNewsFeedFlag=0;
var g_twNewsFeedFlag=0;
var g_fbfirstNewsFeedCheck=0;
var g_msfirstNewsFeedCheck=0;
var g_twfirstNewsFeedCheck=0;
var g_fbUpdatedNewsFeed=0;
var g_msUpdatedNewsFeed=0;
var g_twUpdatedNewsFeed=0;


var g_isLoginFacebook = false;
var g_isLoginMyspace = false;
var g_isLoginTwitter = false;
var g_isShownFacebook = false;
var g_isShownMyspace = false;
var g_isShownTwitter = false;
var g_SPName="facebook";


var g_idleWidth = 460;
var g_idleHeight = 620;
var g_fullscreenWidth = 480;
var g_fullscreenHeight = 800;

var globals = new Object();

globals.isRunning = false;	
globals.runningRequest=null;
globals.runningMethod=null;
globals.timerId=null;
globals.isAborted=null;
globals.isNetwork=null;
globals.iAutoRetry=0;
globals.methodBefKeyResolve=null;
globals.needRetry=false;


globals.normalAddress = "http://snsgw.samsungmobile.com"; 
globals.secureAddress = "https://snsgw.samsungmobile.com";


globals.PersistKey="";
globals.SessionKey="";
globals.MSID="";
globals.TWID="";
globals.mKey="";
globals.credentialKey=null;

function init()
{
	g_bNoSimCard = false ;

	initString();
	
	$("divMain").style.display = "block";
	$("divUpdate").style.display = "none";
	removePopUp();


   	$("lblUpdate").style.color = "#666666";
	$("lblUpdate").onclick = "";	
	
	initAutoRefreshTimer(); 
	
	try 
	{
		widget.addEventListener("widgetendkey", onClose, false);
	}
	catch ( e ) { }
	
	
	try {
		widget.addEventListener("widgetsnsspdelnoti", onSSODelete, false);
	} catch (e) {}
	
	try {
		widget.addEventListener("widgetsnsloginnoti", onSSOLogin, false);
	} catch (e) {}

	resize(g_idleWidth, g_idleHeight);
}


function onSSOLogin() {
	updateLoginInfo();
	returnToMainWindow();
	showNewsFeed();
}









function onSSODelete() {
	$("divNewsfeed").innerHTML = "";
	try{
		widget.setPreferenceForKey( "", "NewsFeed" );
	}catch (e) {}
	
	if(g_callNewsFeedIsRunning){
		g_callNewsFeedIsRunning = false;
		goCancel();
	}
	
	if($("showMore").style.display == "block")
		$("showMore").style.display = "none";	
		
	updateLoginInfo();
	returnToMainWindow();
	showNewsFeed();
}



function updateLoginInfo() {
	var loginInfo = null;
	try {
		loginInfo = widget.SNS.isLogin();
	

	
	if (loginInfo == null) {
		return;
	}
	var loginArray = loginInfo.split(";");
	if (loginArray == null || loginArray.length == 0) {
		return;
	}
	var spInfo = null;
	var spArray = null;
	
	for (var i = 0; i < loginArray.length; i++) {
		spInfo = loginArray[i];
		spArray = spInfo.split("|&&|");
		if (spArray[0] == "facebook") {
			if (spArray[1] == "1") {
				g_isLoginFacebook = true;
				g_isShownFacebook = true;
				globals.SessionKey = spArray[4];
				globals.credentialKey = spArray[5];
				var address = spArray[9];
				globals.normalAddress = address.substring(0, address.length - 1);	
			} else {
				g_isLoginFacebook = false;
				g_isShownFacebook = false;
			}
		}
		else if (spArray[0] == "myspace") {
			if (spArray[1] == "1") {
				g_isLoginMyspace = true;
				g_isShownMyspace = true;
				globals.SessionKey = spArray[4];
				globals.credentialKey = spArray[5];
				globals.MSID = spArray[6];		
				var address = spArray[9];
				globals.normalAddress = address.substring(0, address.length - 1);	
				var mkeyStr = spArray[10];
				globals.mKey = mkeyStr.substring(mkeyStr.indexOf("=") + 1, mkeyStr.length);		
			} else {
				g_isLoginMyspace = false;
				g_isShownMyspace = false;
			}
		}
		else if (spArray[0] == "twitter") {
			if (spArray[1] == "1") {
				g_isLoginTwitter = true;
				g_isShownTwitter = true;
				globals.SessionKey = spArray[4];
				globals.credentialKey = spArray[5];
				globals.TWID = spArray[6];
		        try{
            		widget.setPreferenceForKey( globals.TWID, "tw_UID" );
        		}catch (e) {}
				var address = spArray[9];
				globals.normalAddress = address.substring(0, address.length - 1);	
			} else {
				g_isLoginTwitter = false;
				g_isShownTwitter = false;
			}
		}
	}
	} catch (e) {}
	loadDisplaySettingFromFile();
}


function sendLoginInfo(sp, info) {
	
	if (sp == null || info == null) {
		return;
	}	
	try {
		widget.SNS.singleSignOn("widget", sp, info);
	} 
	catch ( e ) { }
}


function handleLogout(errCode, errSP) {
	
	var logoutInfo = "|&&|" + "0" + "|&&||&&||&&||&&||&&||&&||&&||&&||&&|";
	
	if (errCode == '9001' && errSP != null) {
		
		var errSPArr = errSP.split(";");
		var expireMsg = errSP.replace(/;/g, ",")  + "<br>"
					  + getString('IDS_MA_POP_FACEBOOK_SESSION_EXPIRED') + "<br>"
					  +	getString('IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS');
		
		for (var i = 0; i < errSPArr.length; i++) {
			sendLoginInfo(errSPArr[i], errSPArr[i] + logoutInfo);
		}
		createPopUp(expireMsg, getString('IDS_ST_BODY_OK'), function() {
			onClickToMyAccount();
			removePopUp();
		}, getString('IDS_COM_POP_CANCEL'), removePopUp);
	}
}

function loadDisplaySettingFromFile()
{
	var displayStatus=0;

	try
	{
		displayStatus = widget.preferenceForKey( "displayStatus" ) ; 
		if (displayStatus == null || displayStatus == 0)
		{
			return;
		}
		displayStatus = displayStatus - 0;
		if (1 == (displayStatus & 1)) {
			if (!g_isShownFacebook || g_isShownMyspace || g_isShownTwitter) {
				g_isShownFacebook = false;
			}				
		}
		if (2 == (displayStatus & 2)) {
			if (!g_isShownMyspace || g_isShownFacebook || g_isShownTwitter) {
				g_isShownMyspace = false;
			}
		}

		if (4 == (displayStatus & 4)) {
			if (!g_isShownTwitter || g_isShownFacebook || g_isShownMyspace) {
				g_isShownTwitter = false;
			}

		}
	}
	catch ( e )
	{
	}
}

function initAutoRefreshTimer()
{
	g_refreshSetting = '0' ;
	try
	{
		g_refreshSetting = widget.preferenceForKey( "refreshInterval" ) ;
	}
	catch ( e )
	{
		g_refreshSetting='0';
	}
	
	if ( null == g_refreshSetting || !g_refreshSetting || "" == g_refreshSetting )
	{
		g_refreshSetting = '0' ;
	}
	g_refreshSettingSelect = g_refreshSetting ;

	g_lastUpdateTime = "" ;
	
	try
	{
		g_lastUpdateTime = widget.preferenceForKey( "lastUpdateTime" ) ; 
	}
	catch ( e ) { }
	
	setUpdateTime() ;
}

function loadNewsFeed()
{
    var roopLoad = new Array();
    var data = null;
	var T="";
    try {
        data = widget.preferenceForKey("NewsFeed");
    } catch (e) {}
  
	if(!(data == "undefined" || data == null || data == ""))
    {
        var i=0;
        var iKey = 0;
        var tempArr = data.split("|&&|");
        for( i=0; i<tempArr.length; i=i+30 )
        {
            iKey = tempArr[i].indexOf("SP:");
            if( iKey < 0 ) 
            {
                g_activityNumber = i/30;
                break;
            }
        }
        if( g_activityNumber < 0 ) g_activityNumber = (i+30)/30;
		
        if( g_activityNumber > 0 )
        {
			try {
        		globals.TWID = widget.preferenceForKey("tw_UID");
    		} catch (e) {}
			$("updatedNumber").innerHTML = "(0)";
			g_aSP = new Array(g_activityNumber);
			g_aID = new Array(g_activityNumber);
			g_aCommentType = new Array(g_activityNumber);
			g_aCommentTargetID = new Array(g_activityNumber);
			g_aCommentable = new Array(g_activityNumber);
			g_aForwardable = new Array(g_activityNumber);
			g_aActTime = new Array(g_activityNumber);
			g_aIconURL = new Array(g_activityNumber);
			g_aCommentsCount = new Array(g_activityNumber);
			g_aContent = new Array(g_activityNumber);
			g_aActorID = new Array(g_activityNumber);
			g_aActorType = new Array(g_activityNumber);
			g_aDisplayName = new Array(g_activityNumber);
			g_aProfilePhotoURL = new Array(g_activityNumber);
			g_aAttachAlbumID = new Array(g_activityNumber);
			g_aAttachAlbumName = new Array(g_activityNumber);
			g_aThumbnailURL = new Array(g_activityNumber);
			g_aPropertyName1 = new Array(g_activityNumber);
			g_aPropertyText1 = new Array(g_activityNumber);
			g_aPropertyName2 = new Array(g_activityNumber);
			g_aPropertyText2 = new Array(g_activityNumber);			
			g_aAttachType = new Array(g_activityNumber);
			g_aAttachName = new Array(g_activityNumber);
			g_aCaption = new Array(g_activityNumber);
			g_aDescription = new Array(g_activityNumber);
			g_aNoteID = new Array(g_activityNumber);
			g_aMediaHref = new Array(g_activityNumber);
			g_aMediaType = new Array(g_activityNumber);
			g_aMediaSrc = new Array(g_activityNumber);
			g_aApplicationName = new Array(g_activityNumber);
			roopLoad[roopLoad.length] = "<ul>";
            i = 0;
            for( var j=0; i<g_activityNumber; i++)
            {
                g_aSP[i] = tempArr[j].substring(tempArr[j].indexOf("SP:")+3,tempArr[j++].length);
				g_aID[i] = tempArr[j].substring(tempArr[j].indexOf("aID:")+4,tempArr[j++].length);
				g_aCommentType[i] = tempArr[j].substring(tempArr[j].indexOf("CommentType:")+12,tempArr[j++].length);
				g_aCommentTargetID[i] = tempArr[j].substring(tempArr[j].indexOf("CommentTargetID:")+16,tempArr[j++].length);
				g_aCommentable[i] = tempArr[j].substring(tempArr[j].indexOf("Commentable:")+12,tempArr[j++].length);
				g_aForwardable[i] = tempArr[j].substring(tempArr[j].indexOf("Forwardable:")+12,tempArr[j++].length);
				g_aActTime[i] = tempArr[j].substring(tempArr[j].indexOf("actTime:")+8,tempArr[j++].length);
				g_aIconURL[i] = tempArr[j].substring(tempArr[j].indexOf("iconURL:")+8,tempArr[j++].length);
				g_aCommentsCount[i] = tempArr[j].substring(tempArr[j].indexOf("commentsCount:")+14,tempArr[j++].length);
				g_aContent[i] = tempArr[j].substring(tempArr[j].indexOf("content:")+8,tempArr[j++].length);
				g_aActorID[i] = tempArr[j].substring(tempArr[j].indexOf("aActorID:")+9,tempArr[j++].length);
				g_aActorType[i] = tempArr[j].substring(tempArr[j].indexOf("aActorType:")+11,tempArr[j++].length);
				g_aDisplayName[i] = tempArr[j].substring(tempArr[j].indexOf("displayName:")+12,tempArr[j++].length);
				g_aProfilePhotoURL[i] = tempArr[j].substring(tempArr[j].indexOf("URL:")+4,tempArr[j++].length);
				g_aAttachAlbumID[i] = tempArr[j].substring(tempArr[j].indexOf("attachmentAlbumID:")+18,tempArr[j++].length);
				g_aAttachAlbumName[i] = tempArr[j].substring(tempArr[j].indexOf("attachmentAlbumName:")+20,tempArr[j++].length);
				g_aThumbnailURL[i] = tempArr[j].substring(tempArr[j].indexOf("thumbnailURL:")+13,tempArr[j++].length);
				g_aPropertyName1[i] = tempArr[j].substring(tempArr[j].indexOf("aPropertyName1:")+15,tempArr[j++].length);
				g_aPropertyText1[i] = tempArr[j].substring(tempArr[j].indexOf("aPropertyText1:")+15,tempArr[j++].length);
				g_aPropertyName2[i] = tempArr[j].substring(tempArr[j].indexOf("aPropertyName2:")+15,tempArr[j++].length);
				g_aPropertyText2[i] = tempArr[j].substring(tempArr[j].indexOf("aPropertyText2:")+15,tempArr[j++].length);                
				g_aAttachType[i] = tempArr[j].substring(tempArr[j].indexOf("attachmentType:")+15,tempArr[j++].length);
				g_aAttachName[i] = tempArr[j].substring(tempArr[j].indexOf("attachmentName:")+15,tempArr[j++].length);
				g_aCaption[i] = tempArr[j].substring(tempArr[j].indexOf("caption:")+8,tempArr[j++].length);
				g_aDescription[i] = tempArr[j].substring(tempArr[j].indexOf("description:")+12,tempArr[j++].length);
				g_aNoteID[i] = tempArr[j].substring(tempArr[j].indexOf("noteID:")+7,tempArr[j++].length);
				g_aMediaType[i] = tempArr[j].substring(tempArr[j].indexOf("mediaType:")+10,tempArr[j++].length);
				g_aMediaHref[i] = tempArr[j].substring(tempArr[j].indexOf("mediaHref:")+10,tempArr[j++].length);
				g_aMediaSrc[i] = tempArr[j].substring(tempArr[j].indexOf("mediaSrc:")+9,tempArr[j++].length);
				g_aApplicationName[i] = tempArr[j].substring(tempArr[j].indexOf("applicationName:")+16,tempArr[j++].length);
				T = calcTime(g_aActTime[i]);
				if (g_aSP[i] != "") {
					if (g_aSP[i] == "facebook") {
						roopLoad[roopLoad.length] = makeFacebookHtml(g_html, g_aProfilePhotoURL[i], g_aActorID[i], g_aCommentsCount[i], g_aDisplayName[i], g_aAttachType[i], g_aMediaType[i],g_aContent[i],g_aDescription[i], g_aPropertyName1[i], g_aPropertyText1[i], g_aPropertyName2[i], g_aPropertyText2[i], g_aIconURL[i], T, g_aAttachAlbumID[i], g_aAttachAlbumName[i], g_aThumbnailURL[i], g_aApplicationName[i], g_aAttachName[i], g_aMediaHref[i], g_aCaption[i], g_aID[i], g_aCommentable[i], g_aMediaSrc[i], g_aActorType[i]);
					}
					else if(g_aSP[i] == "myspace"){
						roopLoad[roopLoad.length] = makeMyspaceHtml(g_html, g_aCommentsCount[i], g_aAttachType[i], g_aMediaType[i], g_aProfilePhotoURL[i], g_aDisplayName[i], g_aContent[i], g_aThumbnailURL[i], T, g_aActorID[i], g_aCommentTargetID[i], g_aCommentType[i], g_aCommentable[i], g_aNoteID[i]);
					}
					else if(g_aSP[i] == "twitter"){
						roopLoad[roopLoad.length] = makeTwitterHtml(g_html, g_aProfilePhotoURL[i], g_aActorID[i], T, g_aDisplayName[i], g_aContent[i], g_aID[i], g_aForwardable[i]);
					}
					else{
						return;
					}
				}
            }
			roopLoad[roopLoad.length] = "</ul>";
			$("divNewsfeed").innerHTML = roopLoad.join('');
			$('divNewsfeed').scrollTop = 0;
        }
    }
}
function saveNewsFeed()
{
    var data = "";
    if( g_aSP != null )
    {
        for(var i = 0; i < g_activityNumber; i++)
        {
            if(g_aSP[i] != null) 
            	data += "SP:" + g_aSP[i] + "|&&|";
			else
				data += "SP: |&&|";
				
			if(g_aID[i] != null)
                data += "aID:" + g_aID[i] + "|&&|";
			else
                data += "aID: |&&|";
				
			if(g_aCommentType[i] != null)
                data += "CommentType:" + g_aCommentType[i] + "|&&|";
			else
                data += "CommentType: |&&|";
			if(g_aCommentTargetID[i] != null)
                data += "CommentTargetID:" + g_aCommentTargetID[i] + "|&&|";
			else
                data += "CommentTargetID: |&&|";
			if(g_aCommentable[i] != null)
                data += "Commentable:" + g_aCommentable[i] + "|&&|";
			else
                data += "Commentable: |&&|";
			
			if(g_aForwardable[i] != null)
                data += "Forwardable:" + g_aForwardable[i] + "|&&|";
			else
                data += "Forwardable: |&&|";
												           
            if(g_aActTime[i] != null)
                data += "actTime:" + g_aActTime[i] + "|&&|";
            else
                data += "actTime: |&&|";
           
            if(g_aIconURL[i] != null)
                data += "iconURL:" + g_aIconURL[i] + "|&&|";
            else
                data += "iconURL: |&&|";
            if(g_aCommentsCount[i] != null)
                data += "commentsCount:" + g_aCommentsCount[i] + "|&&|";
            else
                data += "commentsCount: |&&|";
           
            if(g_aContent[i] != null)
                data += "content:" + g_aContent[i] + "|&&|";
            else
                data += "content: |&&|";
            if(g_aActorID[i] != null)
                data += "aActorID:" + g_aActorID[i] + "|&&|";
            else
                data += "aActorID: |&&|";
            if(g_aActorType[i] != null)
                data += "aActorType:" + g_aActorType[i] + "|&&|";
            else
                data += "aActorType: |&&|";
            if(g_aDisplayName[i] != null)
                data += "displayName:" + g_aDisplayName[i] + "|&&|";
            else
                data += "displayName: |&&|";
            if(g_aProfilePhotoURL[i] != null)
                data += "URL:" + g_aProfilePhotoURL[i] + "|&&|";
            else
                data += "URL: |&&|";
                
            if(g_aAttachAlbumID[i] != null)
                data += "attachmentAlbumID:" + g_aAttachAlbumID[i] + "|&&|";
            else
                data += "attachmentAlbumID: |&&|";
            if(g_aAttachAlbumName[i] != null)
                data += "attachmentAlbumName:" + g_aAttachAlbumName[i] + "|&&|";
            else
                data += "attachmentAlbumName: |&&|";
            if(g_aThumbnailURL[i] != null)
                data += "thumbnailURL:" + g_aThumbnailURL[i] + "|&&|";
            else
                data += "thumbnailURL: |&&|";
			if(g_aPropertyName1[i] != null)
                data += "aPropertyName1:" + g_aPropertyName1[i] + "|&&|";
			else
                data += "aPropertyName1: |&&|";
			if(g_aPropertyText1[i] != null)
                data += "aPropertyText1:" + g_aPropertyText1[i] + "|&&|";
			else
                data += "aPropertyText1: |&&|";
			if(g_aPropertyName2[i] != null)
                data += "aPropertyName2:" + g_aPropertyName2[i] + "|&&|";
			else
                data += "aPropertyName2: |&&|";
			if(g_aPropertyText2[i] != null)
                data += "aPropertyText2:" + g_aPropertyText2[i] + "|&&|";
			else
                data += "aPropertyText2: |&&|";
				                
            if(g_aAttachType[i] != null)
                data += "attachmentType:" + g_aAttachType[i] + "|&&|";
			else
                data += "attachmentType: |&&|";
                    
            if(g_aAttachName[i] != null)
                data += "attachmentName:" + g_aAttachName[i] + "|&&|";
            else
                data += "attachmentName: |&&|";
                
            if(g_aCaption[i] != null)
                data += "caption:" + g_aCaption[i] + "|&&|";
            else
                data += "caption: |&&|";
                
            if(g_aDescription[i] != null)
                data += "description:" + g_aDescription[i] + "|&&|";
            else
                data += "description: |&&|";
            if(g_aNoteID[i] != null)
                data += "noteID:" + g_aNoteID[i] + "|&&|";
            else
                data += "noteID: |&&|";
            if(g_aMediaType[i] != null)
                data += "mediaType:" + g_aMediaType[i] + "|&&|";
            else
                data += "mediaType: |&&|";
								                
            if(g_aMediaHref[i] != null)
                data += "mediaHref:" + g_aMediaHref[i] + "|&&|";
            else
                data += "mediaHref: |&&|";
            if(g_aMediaSrc[i] != null)
                data += "mediaSrc:" + g_aMediaSrc[i] + "|&&|";
            else
                data += "mediaSrc: |&&|";
            
            if(g_aApplicationName[i] != null)
                data += "applicationName:" + g_aApplicationName[i] + "|&&|";
            else
                data += "applicationName: |&&|";				
        }
		data = replaceAll(data,'\'','\'\'');
        try{
            widget.setPreferenceForKey( data, "NewsFeed" );
        }catch (e) {
        }
    }
}

function onClose()
{
	if (globals.isRunning) 
	{
		try	
		{	 
			window.widget.error.notify( 1 ); 
		} 
		catch( e ) { 
			globals.runningRequest.req.abort(); 
		}		
		globals.isRunning = false;
	}
	removePopUp();
	if ($("divComment").style.display == "block") {
		onBtnCommentClose();
	} else {
		stopCommentLoadingAnimation();
		hideStatusUpdate();
	}
}

function resize( width, height, fullscreen )
{
	try
	{
		widget.window.resizeWindow( width, height ) ;
	}
	catch ( e )
	{
		window.resizeTo( width, height ) ;
	}
}

function setUpdateTime()
{
	clearTimeout( g_updateTimer	) ;

	if ( '0' == g_refreshSetting )
	{
		return ;
	}

	var today = new Date() ;
	
	try
	{
		g_lastUpdateTime = widget.preferenceForKey( "lastUpdateTime" ) ; 
	}
	catch ( e )
	{
		g_lastUpdateTime = today ;
	}
	
	if ( !g_lastUpdateTime || null == g_lastUpdateTime || "" == g_lastUpdateTime )
	{
		g_lastUpdateTime = today ;
	}

	var lastUpdateTime = new Date( g_lastUpdateTime ) ;
	var diff = today - lastUpdateTime ;

	if ( diff >= 0 )
	{
		if ( diff < 1000 )
		{
			try
			{
				widget.setPreferenceForKey( lastUpdateTime, "lastUpdateTime" ) ; 
			}
			catch ( e ) { 	}
		}

		var time = 0 ;
		switch ( g_refreshSetting )
		{
			case '0' :	time = 0 ;						break ;   
			case '1' :	time = 1 * 1000 * 60 * 60 ;		break ;   
			case '2' :	time = 4 * 1000 * 60 * 60 ;		break ;   
			case '3' :	time = 8 * 1000 * 60 * 60 ;		break ;   
			case '4' :	time = 24 * 1000 * 60 * 60 ;	break ;   
		}
		if ( time > 0 )
		{
			if ( diff >= time )
			{
                    g_bAutoRefreshing = true ;
					removePopUp();
				    pageInit() ;
				g_updateTimer = setTimeout( "setUpdateTime()", time ) ;
			}
			else
			{
				g_updateTimer = setTimeout( "setUpdateTime()", eval(time - diff) ) ;
			}
		}
	}

	delete today ;
	delete lastUpdateTime ;
}

function saveSession( key )
{
    globals.SessionKey = key ;
}

function getXMLHTTPRequestPost(url,callback,body,startRefresh)
{
	if(startRefresh != 'OFF') { showRefresh(); }
	globals.runningRequest = new cRequest(url, callback, startRefresh, 'POST', body);
}
function getXMLHTTPRequestGet(url,callback,body,startRefresh)
{
	if(startRefresh != 'OFF') { showRefresh(); }
	globals.runningRequest = new cRequest(url, callback, startRefresh, 'GET', body);
}

function mustCallAfterNotify()
{
	 window.document.location="#top";
}

function goCancel() 
{
	if(globals.timerId) 
	{
		clearTimeout(globals.timerId);
		globals.timerId= null;
	}
	if(!globals.isAborted) 
	{
	    try	
			{
				window.widget.error.notify( 1 );
			}
			catch( e ) { }	
	    globals.isAborted = true;
	    globals.isRunning = false;
	    showRefreshAnimation( false );
	}
}

function stopRefreshing()
{
	    showRefreshAnimation( false );
}

function retry() {
	if(globals.runningMethod !=null  ) 
	{
	  globals.isRunning = false; 
		globals.runningMethod.call();
	}
}

function replaceAll(str, orgStr, repStr) 
{	
	if (str  == null || str == "" ) return "";
	else return str.split(orgStr).join(repStr);
}

function showRefresh() 
{
	return;
}

function getSimInfo() {
	var MccMnc=null;
	var Mnc=null;

    try {
        MccMnc = widget.sysInfo.SIM.getMccMnc();
        if (MccMnc == null || MccMnc == "") {
            return false;
        } else {
            g_Mcc = MccMnc.substr(0, 3);
            Mnc = MccMnc.substr(3);
            return true;
        }
    } catch (e) {
        return false;
    }
}

function getModelInfo()
{
	var userAgent = navigator.userAgent;
	
	var modelStr = "";
	var tempStr = userAgent.split("SAMSUNG-");
		
	if (tempStr.length > 1) {
		modelStr = tempStr[1];
		tempStr = modelStr.split(" ")[0];
		
		modelStr = tempStr.replace(";","");
		tempStr = modelStr.split("/");
		MODEL_CODE = tempStr[0];
		if (tempStr.length > 1) {
			MODEL_VERSION = tempStr[1];
		} else {
			MODEL_VERSION = "";
		}
	}
}

function getCSC()
{
	var code = null;
	try
	{
		code = widget.getCSC();
	}
	catch ( e )
	{
		code = "";
	}
	return code;
}

function checkIdleStatus( defaultVal )
{
    try 
    {
	    if( widget.checkIdleStatus()=="foregroundappl" ) return false;
	    else return true;
    }
    catch ( e ) { return defaultVal; }
}

function isValidText(inputText)
{
	for(var i = 0; i < inputText.length; i++)
	{
		if(inputText[i] != " ")
			return true;
	}
	
	return false;
}

String.prototype.trim = function() { 
    return this.replace(/^\s*|\s*$/g, '');  
};



function calcTime(T) {
	var today = new Date(T*1000);
	var year = today.getFullYear();
	
	if (year < 2000)
		year = year + 1900;
		
	var month = today.getMonth() + 1;
	var day = today.getDate();
	var hour = today.getHours();
	var hourUTC = today.getUTCHours();
	var diff = hour - hourUTC;
	var hDiff = Math.abs(diff);
	var minute = today.getMinutes();
	var minuteUTC = today.getUTCMinutes();
	var mDiff;
	var second = today.getSeconds();
	var tz;
	
	if (minute != minuteUTC && minuteUTC < 30 && diff < 0) hDiff--;
	if (minute != minuteUTC && minuteUTC > 30 && diff > 0) hDiff--;
	if (minute != minuteUTC) mDiff = ":30";
	else mDiff = ":00";
	
	if (hDiff < 10) tz = "0" + hDiff + mDiff;
	else tz = "" + hDiff + mDiff;

	if (diff < 0) tz = "-" + tz;
	else tz = "+" + tz;

	g_timeZone = tz;

	if (month <= 9) month = "0" + month;
	if (day <= 9) day = "0" + day;
	if (hour <= 9) hour = "0" + hour;
	if (minute <= 9) minute = "0" + minute;
	if (second <= 9) second = "0" + second;
	var time = year + "-" + month + "-" + day + "&nbsp;" + hour + ":" + minute + ":" + second;
	return time;
}
function makeFacebookHtml(h, ppURL, acID, cCount, dName, aType, mType, cont, desc, pName1, pText1, pName2, pText2, iURL, t, alID, alName, tURL, appName, atName, mHref, capt, id, commentable, mSrc, acType){
	var roopText = new Array();
	var type="activity";
	var sp="facebook";
	var tmpStr = alID + "|&&|" + alName;
	var tmpInt = parseInt(cCount);
	var tmpInfoID = "info_" + id.substring(1, id.length);
	var photoPTag = sp + "_photoP_"+ id ;
	var photoImgTag = sp + "_photoImg_"+ id ;
	var userPhotoPTag  = sp + "_userPhotoP_"+ id ;
	var userPhotoImgTag  = sp + "_userPhotoImg_"+ id ;
	if(g_fbUpdatedNewsFeed==1) roopText[roopText.length] = '<li class="facebook unread">';
	else roopText[roopText.length] = '<li class="facebook">';
	roopText[roopText.length] = '<div class="photoframe">';
	if (acType == "profile") {
		if (ppURL == "" || ppURL == null) 
			roopText[roopText.length] = '<div class="user_photo_no" onclick="onClickProfilePhoto_Facebook(\'' + acID + '\', \'' + dName + '\', \'' + ppURL + '\');"></div>';
		else
			roopText[roopText.length] = '<div id="'+userPhotoPTag+'" class="user_photo_no" onclick="onClickProfilePhoto_Facebook(\'' + acID + '\', \'' + dName + '\', \'' + ppURL + '\');"><img id="'+userPhotoImgTag+'" src="' + ppURL + '" height="'+USER_PHOTO_HEIGHT+'" width="'+USER_PHOTO_WIDTH+'" onload="displayBgImg(\''+userPhotoPTag+'\',\'user_photo\');" onerror="displayErrorImg(\''+userPhotoPTag+'\' , \''+userPhotoImgTag+'\', \'user_photo_error\' )" /></div>';		
	}
	else{
		if (ppURL == "" || ppURL == null) 
			roopText[roopText.length] = '<div class="user_photo_no" ></div>';
		else
			roopText[roopText.length] =  '<div id="'+userPhotoPTag+'" class="user_photo_no" ><img id="'+userPhotoImgTag+'" src="' + ppURL + '" height="'+USER_PHOTO_HEIGHT+'" width="'+USER_PHOTO_WIDTH+'" onload="displayBgImg(\''+userPhotoPTag+'\',\'user_photo\');"  onerror="displayErrorImg(\''+userPhotoPTag+'\' , \''+userPhotoImgTag+'\', \'user_photo_error\' )"/></div>';
	}
	roopText[roopText.length] =  '<div class="wgt_icon"></div></div>';
	if (tmpInt < 100) roopText[roopText.length] =  '<div class="info" id=\"' + tmpInfoID + '\">';
	else roopText[roopText.length] =  '<div class="info_02" id=\"' + tmpInfoID + '\">';
	roopText[roopText.length] =  '<p class="name">' + dName + '</p>';
	if(aType == "photo" && mType == "photo"){
		roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
		roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
		if(tURL == "" || tURL == null) roopText[roopText.length] =  '<p class="add_photo" onclick="onClickPhoto(\'' + acID + '\', \'' + tmpStr + '\');"></p>';
		else roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo" onclick="onClickPhoto(\'' + acID + '\', \'' + tmpStr + '\');"><img id="'+photoImgTag+'" src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');" onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\', \'error_photo\' )"/></p>';
	}
	else if(aType == "video" || mType == "video"){
		if (cont != "") {
			roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
		}
		else{
			if(desc != "")
				roopText[roopText.length] =  '<p class="subject">' + desc + '</p>';
		}
		roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
		if (tURL == "" || tURL == null) {
			roopText[roopText.length] =  '<p class="add_photo"></p>';
		}
		else {
			if (mHref == null || mHref == "") {
				if(mSrc == null || mSrc == "")
					roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo"><img id="'+photoImgTag+'" src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'"  onload="displayBgImg(\''+photoPTag+'\',\'photo\');" onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\' , \'error_photo\' )"/></p>';
				else
					roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo" onclick="showMoveToFacebookWAP(\'' + mSrc + '\');"><img id="'+photoImgTag+'" src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');"  onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\' , \'error_photo\' )"/></p>';
			}
			else
				roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo" onclick="showMoveToFacebookWAP(\'' + mHref + '\');"><img id="'+photoImgTag+'" src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');"  onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\', \'error_photo\'  )"/></p>';
		}
	}
	else if(aType == "link"){
		if(mType == "link"){
			roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
			roopText[roopText.length] =  '<p class="url" onclick="showMoveToFacebookWAP(\'' + mHref + '\');">' + capt + '</p>';
			roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
			if(tURL == "" || tURL == null) roopText[roopText.length] =  '<p class="add_photo"></p>';
			else roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo"><img id="'+photoImgTag+'" src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');" onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\' , \'error_photo\' )"/></p>';
	}
		else{
		roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
			if(capt.indexOf("http://") == -1)
				roopText[roopText.length] =  '<p class="url" onclick="showMoveToFacebookWAP(\'' + capt + '\');">' + capt + '</p>';
			else
				roopText[roopText.length] =  '<p class="url" onclick="showMoveToFacebookWAP(\'' + capt + '\');">' + capt + '</p>';
		roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
		}
	}
	else if(aType == "other"){
		roopText[roopText.length] =  '<p class="subject">' + desc + '</p>';
		roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
	}
	else if(aType == "event"){
		var tmp1 = desc.indexOf("am");
		var tmp2 = desc.indexOf("pm");
		
		if(tmp1 != -1)
			roopText[roopText.length] =  '<p class="subject">' + cont + '<br>' + capt + '<br>' + desc.substring(0,tmp1+3) + '<br>' + desc.substring(tmp1+3) + '</p>';
		else if(tmp2 != -1)
			roopText[roopText.length] =  '<p class="subject">' + cont + '<br>' + capt + '<br>' + desc.substring(0,tmp2+3) + '<br>' + desc.substring(tmp2+3) + '</p>';
		else
			roopText[roopText.length] =  '<p class="subject">' + cont + '<br>' + capt + '<br>' + desc + '</p>';
		
		roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
		if (tURL != null && tURL.length > 0) {
			roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo"><img id="'+photoImgTag+'"  src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');" onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\' , \'error_photo\' )"/></p>';
		}
	}
	else if(aType == "" || aType == null){
		if (mType == "link") {
			roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
			roopText[roopText.length] =  '<p class="url" onclick="showMoveToFacebookWAP(\'' + mHref + '\');">' + capt + '</p>';
			roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
	
			if(tURL == "" || tURL == null) roopText[roopText.length] =  '<p class="add_photo"></p>';
			else roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo"><img id="'+photoImgTag+'"  src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');" onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\', \'error_photo\'  )"/></p>';
		}
		else{
			if (cont != "") {
				roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
			}
			else{
				if(capt != "")
					roopText[roopText.length] =  '<p class="subject">' + capt + '</p>';
			}
			if(iURL == "" || iURL == null)
				roopText[roopText.length] =  '<p class="time">' + t + '</p>';
			else
				roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
		}
	}
	else if (aType == "album") {
		if(mType == "link"){
			if(tURL == "" || tURL == null) roopText[roopText.length] =  '<p class="add_photo" onclick="onClickPhoto(\'' + acID + '\', \'' + tmpStr + '\');"></p>';
			else roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo" onclick="onClickPhoto(\'' + acID + '\', \'' + tmpStr + '\');"><img id="'+photoImgTag+'" src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');" onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\', \'error_photo\' )"/></p>';
			roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
		}
		else if(mType == "album" || mType == "photo"){
			if(tURL == "" || tURL == null) roopText[roopText.length] =  '<p class="add_photo" onclick="onClickPhoto(\'' + acID + '\', \'' + tmpStr + '\');"></p>';
			else roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo" onclick="onClickPhoto(\'' + acID + '\', \'' + tmpStr + '\');"><img id="'+photoImgTag+'" src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');" onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\', \'error_photo\' )"/></p>';
			roopText[roopText.length] =  '<p class="subject">' + alName + '</p>';
			roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';		
		}
		else{
			roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
			roopText[roopText.length] =  '<p class="url" onclick="showMoveToFacebookWAP(\'' + mHref + '\');">' + capt + '</p>';
			roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
			if(tURL == "" || tURL == null) roopText[roopText.length] =  '<p class="add_photo"></p>';
			else roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo"><img id="'+photoImgTag+'"  src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');" onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\', \'error_photo\'  )"/></p>';
		}	
	}
	else if(aType == "note"){
		if (cont != "") {
			roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
		}
		else {
			if (capt != "") 
				roopText[roopText.length] =  '<p class="subject">' + capt + '</p>';
		}
		if(iURL == "" || iURL == null)
			roopText[roopText.length] =  '<p class="time">' + t + '</p>';
		else
			roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';

		if(tURL != "")
			roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo"><img id="'+photoImgTag+'" src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'"  onload="displayBgImg(\''+photoPTag+'\',\'photo\');" onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\' , \'error_photo\' )"/></p>';
	}
	else{
		if (cont != "") {
			roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
		}
		else {
			if (capt != "") 
				roopText[roopText.length] =  '<p class="subject">' + capt + '</p>';
		}
		if(iURL == "" || iURL == null)
			roopText[roopText.length] =  '<p class="time">' + t + '</p>';
		else
			roopText[roopText.length] =  '<p class="time"><img src="' + iURL + '" />' + t + '</p>';
	}
	roopText[roopText.length] =  '</div>';

	if(dName.indexOf('\'') != -1)
		dName = replaceAll(dName,'\'','\\\'');

	if (commentable == "true") {
		var divCommentID = "C_"+sp+"_"+id;
		if (tmpInt == 0) {
			roopText[roopText.length] =  '<div class="edit comment_00" id=\"' + divCommentID + '\" onclick="onBtnComment(\'' + sp + '\', \'' + tmpInt + '\',\'' + id + '\',\'' + type + '\',\'' + acID + '\',\'' + dName + '\');"></div></li>';
		}
		else if (tmpInt > 0 && tmpInt < 100) {
			roopText[roopText.length] =  '<div class="edit comment_01" id=\"' + divCommentID + '\" onclick="onBtnComment(\'' + sp + '\', \'' + tmpInt + '\',\'' + id + '\',\'' + type + '\',\'' + acID + '\',\'' + dName + '\');">' + cCount + '</div></li>';
		}
		else if (tmpInt >= 100 && tmpInt < 1000) {
			roopText[roopText.length] =  '<div class="edit comment_02" id=\"' + divCommentID + '\" onclick="onBtnComment(\'' + sp + '\', \'' + tmpInt + '\',\'' + id + '\',\'' + type + '\',\'' + acID + '\',\'' + dName + '\');">' + cCount + '</div></li>';
		}
		else if (tmpInt >= 1000) {
			roopText[roopText.length] =  '<div class="edit comment_02" id=\"' + divCommentID + '\" onclick="onBtnComment(\'' + sp + '\', \'' + tmpInt + '\',\'' + id + '\',\'' + type + '\',\'' + acID + '\',\'' + dName + '\');">999</div></li>';
		}
		else {}
	}
	return roopText.join('');
}
function makeMyspaceHtml(h, cCount, aType, mType, ppURL, dName, cont, tURL, t, acID, comID, comType, commentable, noteID, alID){
	var roopText = new Array();
	var sp="myspace";
	var tmpInt = parseInt(cCount);
	var str1="profilePhoto";
	var str2="viewMore";
	var str3="note";
	var str4="photoAlbum";
	var tmpInfoID = "info_" + comID.substring(1, comID.length);
	var photoPTag = sp + "_photoP_"+ comID ;
	var photoImgTag = sp + "_photoImg_"+ comID ;
	var userPhotoPTag  = sp + "_userPhotoP_"+ comID ;
	var userPhotoImgTag  = sp + "_userPhotoImg_"+ comID ;
	g_commentActorID = acID;
	g_msUpdatedNewsFeed == 1 ? roopText[roopText.length] =  '<li class="myspace unread">' : roopText[roopText.length] =  '<li class="myspace">';
	if((aType == "mood" && mType == "icon") || (aType == "" && mType == "")){
		roopText[roopText.length] =  '<div class="photoframe">';
		if(ppURL == ""  || ppURL == null) roopText[roopText.length] =  '<div class="user_photo_no" onclick="showMoveToMyspaceWAP(\'' + str1 + '\',\'' + acID + '\',\'\',\'\');"></div>';
		else roopText[roopText.length] =  '<div id="'+userPhotoPTag+'" class="user_photo_no" onclick="showMoveToMyspaceWAP(\'' + str1 + '\',\'' + acID + '\',\'\',\'\');"><img id="'+userPhotoImgTag+'"  src="' + ppURL + '" height="'+USER_PHOTO_HEIGHT+'" width="'+USER_PHOTO_WIDTH+'" onload="displayBgImg(\''+userPhotoPTag+'\',\'user_photo\');" onerror="displayErrorImg(\''+userPhotoPTag+'\' , \''+userPhotoImgTag+'\', \'user_photo_error\' )"/></div>';
	}
	else{
		roopText[roopText.length] =  '<div class="imgframe">';
		if(aType == "photo" || mType == "photo"){
			roopText[roopText.length] =  '<div class="img01"></div>';
		}
		else if(aType == "note" || mType == "note"){
			roopText[roopText.length] =  '<div class="img02" onclick="showMoveToMyspaceWAP(\'' + str3 + '\',\'' + acID + '\',\'' + noteID + '\',\'\');"></div>';
		}
		else if(aType == "video" || mType == "video"){
			roopText[roopText.length] =  '<div class="img03"></div>';
		}
		else{
		}
	}
	roopText[roopText.length] =  '<div class="wgt_icon"></div></div>';
	if (tmpInt < 100) roopText[roopText.length] =  '<div class="info" id=\"' + tmpInfoID + '\">';
	else roopText[roopText.length] =  '<div class="info_02" id=\"' + tmpInfoID + '\">';
	roopText[roopText.length] =  '<p class="name">' + dName + '</p>';
	roopText[roopText.length] =  '<p class="subject">' + cont + '</p>';
	if((aType == "mood" && mType == "icon") || (aType == "note" || mType == "note")){
		!(tURL == "" || tURL == null) ? roopText[roopText.length] =  '<p class="time"><img src="' + tURL + '" />' + t + '</p>' : roopText[roopText.length] =  '<p class="time">' + t + '</p>';
	}
	else if(aType == "photo" || mType == "photo"){
		roopText[roopText.length] =  '<p class="time">' + t + '</p>';
		!(tURL == "" || tURL == null) ? roopText[roopText.length] =  '<p id="'+photoPTag+'" class="add_photo" onclick="showMoveToMyspaceWAP(\'' + str4 + '\',\'' + acID + '\',\'\',\'' + alID + '\');"><img id="'+photoImgTag+'" src="' + tURL + '" width="'+PHOTO_WIDTH+'" height="'+PHOTO_HEIGHT+'" onload="displayBgImg(\''+photoPTag+'\',\'photo\');"  onerror="displayErrorImg(\''+photoPTag+'\' , \''+photoImgTag+'\', \'error_photo\' )"/>' : roopText[roopText.length] =  '<p class="add_photo" onclick="showMoveToMyspaceWAP(\'' + str4 + '\',\'' + acID + '\',\'\',\'' + alID + '\');"></p>';
        }
	else if(aType == "" && mType == ""){
		roopText[roopText.length] =  '<p class="time">' + t + '</p>';
	}
	else{
	}
	roopText[roopText.length] =  '</div>';
	
	roopText[roopText.length] =  '<div class="edit view" onclick="showMoveToMyspaceWAP(\'' + str2 + '\',\'' + acID + '\',\'\',\'\');"></div>';
	
	if(dName.indexOf('\'') != -1)
		dName = replaceAll(dName,'\'','\\\'');

	if (commentable == "true") {
		var divCommentID = "C_"+sp+"_"+comID;
		if(aType == "photo" || aType == "note"){
			roopText[roopText.length] =  '<div class="edit comment_03" onclick="onBtnComment(\'' + sp + '\',\'' + tmpInt + '\',\'' + comID + '\',\'' + comType + '\',\'' + acID + '\',\'' + dName + '\');"></div></li>'
		}
		else{	
		if (tmpInt == 0) {
			roopText[roopText.length] =  '<div class="edit comment_00" id=\"' + divCommentID + '\" onclick="onBtnComment(\'' + sp + '\',\'' + tmpInt + '\',\'' + comID + '\',\'' + comType + '\',\'' + acID + '\',\'' + dName + '\');"></div></li>'
		}
		else if (tmpInt > 0 && tmpInt < 100) {
			roopText[roopText.length] =  '<div class="edit comment_01" id=\"' + divCommentID + '\" onclick="onBtnComment(\'' + sp + '\',\'' + tmpInt + '\',\'' + comID + '\',\'' + comType + '\',\'' + acID + '\',\'' + dName + '\');">' + cCount + '</div></li>';
		}
		else if (tmpInt >= 100 && tmpInt < 1000) {
			roopText[roopText.length] =  '<div class="edit comment_02" id=\"' + divCommentID + '\" onclick="onBtnComment(\'' + sp + '\',\'' + tmpInt + '\',\'' + comID + '\',\'' + comType + '\',\'' + acID + '\',\'' + dName + '\');">' + cCount + '</div></li>';
		}
		else if (tmpInt >= 1000) {
			roopText[roopText.length] =  '<div class="edit comment_02" id=\"' + divCommentID + '\" onclick="onBtnComment(\'' + sp + '\',\'' + tmpInt + '\',\'' + comID + '\',\'' + comType + '\',\'' + acID + '\',\'' + dName + '\');">999</div></li>';
		}
		}
	}
	return roopText.join('');
}
function makeTwitterHtml(h, ppURL, acID, t, dName, cont, id, forwardable){
	var roopText = new Array();
	var divTwitterInfoID = "twitter_"+id;
	var divRetweetId = "retweet_"+id;
	var sp = "twitter";
	var userPhotoPTag  = sp + "_userPhotoP_"+ id ;
	var userPhotoImgTag  = sp + "_userPhotoImg_"+ id ;

	g_twUpdatedNewsFeed==1 ? roopText[roopText.length] =  '<li class="twitter unread">' : roopText[roopText.length] =  '<li class="twitter">';
	roopText[roopText.length] =  '<div class="photoframe">';
	(ppURL == "" || ppURL == null) ? roopText[roopText.length] =  '<div class="user_photo_no" onclick="onClickProfilePhoto_Twitter(\'' + acID + '\');"></div>' : roopText[roopText.length] =  '<div id="'+userPhotoPTag+'" class="user_photo_no" onclick="onClickProfilePhoto_Twitter(\'' + acID + '\');"><img id="'+userPhotoImgTag+'" src="' + ppURL + '" height="'+USER_PHOTO_HEIGHT+'" width="'+USER_PHOTO_WIDTH+'" onload="displayBgImg(\''+userPhotoPTag+'\',\'user_photo\');"  onerror="displayErrorImg(\''+userPhotoPTag+'\' , \''+userPhotoImgTag+'\', \'user_photo_error\' )"/></div>';
	roopText[roopText.length] =  '<div class="wgt_icon"></div></div>';
	roopText[roopText.length] =  '<div id=\"' + divTwitterInfoID + '\" class="info">';
	roopText[roopText.length] =  '<p class="name">' + dName + '</p>';
	roopText[roopText.length] =  '<p class="subject">' + replaceURLWithHTMLLinks(cont) + '</p>';
	
	if (forwardable != "done") {
		roopText[roopText.length] =  '<p class="time">' + t + '</p></div>';
	}
	else {
		var tmpStr = getString('IDS_WGT_BODY_RETWEETED_BY_YOU');
		roopText[roopText.length] =  '<p class="time">' + t + '</p><p class="subject">' + tmpStr + '</p></div>';
	}
	
	if(dName.indexOf('\'') != -1)
		dName = replaceAll(dName,'\'','\\\'');
	
	if (acID != globals.TWID) {
		roopText[roopText.length] =  '<div class="edit reply" onclick="onClickReply(\'' + dName + '\');"></div>';
		
		if (forwardable == "true") 
			roopText[roopText.length] =  '<div id=\"' + divRetweetId + '\" class="edit retweet" onclick="showRetweetPopup(\'' + id + '\');"></div></li>';
		else if (forwardable == "done") 
			roopText[roopText.length] =  '<div id=\"' + divRetweetId + '\" class="edit retweeted"></div></li>';
	}
		
	return roopText.join('');
}


function makeCommentListView(h, cTime, cont, cName, ppURL){
	var roopText = new Array();
	roopText[roopText.length] = '<li>';
	if (g_commentSP == "facebook") {
		if (ppURL == "" || ppURL == null) 
			roopText[roopText.length] = '<div class="user_img_fb" ></div>';
		else 
			roopText[roopText.length] = '<div class="user_img_fb"><img src="' + ppURL + '" height="'+USER_PHOTO_HEIGHT+'" width="'+USER_PHOTO_WIDTH+'"/></div>';
	}
	else if(g_commentSP == "myspace"){
		if (ppURL == "" || ppURL == null) 
			roopText[roopText.length] = '<div class="user_img_ms" ></div>';
		else 
			roopText[roopText.length] = '<div class="user_img_ms"><img src="' + ppURL + '" height="'+USER_PHOTO_HEIGHT+'" width="'+USER_PHOTO_WIDTH+'"/></div>';
	}
	roopText[roopText.length] = '<div class="msg_info">';
	roopText[roopText.length] = '<div class="user_name">' + cName + '</div>';
	if (g_commentSP == "me2day") {
		roopText[roopText.length] = '<div class="user_msg">' + replaceAHrefTag(cont) + '</div>'; 
	}
	else
	{
		roopText[roopText.length] = '<div class="user_msg">' + cont + '</div>'; 
	}

	roopText[roopText.length] = '<div class="user_time">' + cTime + '</div></div></li>';
	return roopText.join('');
}
function setScrollposition ( _contentObj ) {

	var currScrollTop = 0;
	currScrollTop = $(_contentObj).scrollTop;

	if( _contentObj == "content" ) g_scrollPosition =  currScrollTop;
	else if ( _contentObj == "commentContent" ) g_commentScrollPosition = currScrollTop;
}
function rememberScrollPosition( _contentObj ){

	var currScrollPosition = 0;
	if( _contentObj == "content" ) currScrollPosition = g_scrollPosition;
	else if( _contentObj == "commentContent" ) currScrollPosition = g_commentScrollPosition;

	$(_contentObj).scrollTop = currScrollPosition;
}
function displayErrorImg(_photoPTag,_photoImgTag,_errorClassName)
{
	$(_photoPTag).className = _errorClassName;
	$(_photoImgTag).style.display = "none";
}
function displayBgImg (_photoPTag,_className){
	$(_photoPTag).className = _className;
}

function calcByte(str){
	var cnt = 0;
	for (var i = 0; i < str.length; i++) {
		if (str.charCodeAt(i) > 127) 
			cnt += 2;
		else 
			cnt++;
	}
	return cnt;
}
function initNewsfeed(){
	$("showMore").style.color = "gray";
	stopLoadingAnimation();
	
	g_showMoreFlag = 0;
	g_newsFeedCount = 0;
	g_html="";
}
function initString()
{
	$("writeComment").innerHTML = getString('IDS_WGT_HEADER_ADD_COMMENT');
	$("showMore").innerHTML = getString('IDS_TW_SK3_SHOW_MORE');
	$("loadingText").innerHTML = getString('IDS_FB_POP_LOADING_ING');
	$("lblCommentShowMore").innerHTML = getString('IDS_TW_SK3_SHOW_MORE');
	$("commentLoadingText").innerHTML = getString('IDS_FB_POP_LOADING_ING');	
	
	$("lblHeaderTitle").innerHTML = getString('IDS_WGT_HEADER_FEEDS_AND_UPDATE');
	$("lblStatusUpdate").innerHTML = getString('IDS_WGT_BODY_WRITE_SOMETHING_ING');
	$("divRegister").innerHTML = getString('IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS');
	$("lblHeaderStatusUpdate").innerHTML = getString('IDS_WGT_HEADER_STATUS_UPDATE');

	$("lblHeaderSettings").innerHTML = getString('IDS_WGT_HEADER_SETTINGS');
	$("lblAutoRefresh").innerHTML = getString('IDS_WGT_OPT_AUTO_REFRESH');
	$("lblServiceOnOff").innerHTML = getString('IDS_WGT_HEADER_SERVICE_ON_OFF');
	$("lblUpdate").innerHTML = getString('IDS_WGT_SK_UPDATE');
	$("lblSettingCancel").innerHTML = getString('IDS_COM_POP_CANCEL');
	
	$("lblAutoRefreshHeader").innerHTML = getString('IDS_WGT_OPT_AUTO_REFRESH');
	$("lblAutoRefreshOpt0").innerHTML = getString('IDS_IM_POP_NONE');
	$("lblAutoRefreshOpt1").innerHTML = getString('IDS_WGT_POP_EVERY_1_HOURS');
	$("lblAutoRefreshOpt2").innerHTML = getString('IDS_WGT_POP_EVERY_4_HOURS');
	$("lblAutoRefreshOpt3").innerHTML = getString('IDS_WGT_POP_EVERY_8_HOURS');
	$("lblAutoRefreshOpt4").innerHTML = getString('IDS_WGT_POP_ONCE_A_DAY');
	$("lblAutoRefreshBtn1").innerHTML = getString('IDS_ST_BODY_OK');
	$("lblAutoRefreshBtn2").innerHTML = getString('IDS_COM_POP_CANCEL');
}

function myspacePhotoBlogCommentHtml(h, cID){
	var b=0;
	var numOfCommentCount=0;
	var pos=0;
	var cnt=0;
	var i=1;
	var tmpPos=0;
	var posPlusb=0;
	var commentHeadStr="";
	var headStr="";
	var midStr="";
	var tailStr="";
	b = calcByte(cID);
	numOfCommentCount = calcByte(g_newsFeedCommentCount.toString());
	pos = h.lastIndexOf(cID);
	if( pos == -1)
		return;
	posPlusb = pos+b;

	for (i = 1; i<100; i++) {
		if (h.charAt(pos - i) == "\"") {
			cnt++;
			if(cnt == 2){
				tmpPos = pos-i;
				//debugForm("*commentHeadStr*" + commentHeadStr);
				commentHeadStr = h.substring(0, pos-i);
				break;
			}
		}		
	}
	// <div class="edit comment|from here -->|" onclick="onBtnComment('facebook', '|<-- to here|0','1155310845_1290580662019','aaa');"></div>
	headStr = h.substring(tmpPos, pos-4);
	for (i = 1; i<100; i++) {
		if (h.charAt(posPlusb+i) == ">") {
			midStr = h.substring(pos-3, posPlusb+i+1);
			//debugForm("*midStr*" + midStr);
			tailStr = h.substring(posPlusb+i+1);
			//debugForm("*tailStr*" + tailStr);
			break;
		}
	}

	g_newsFeedCommentCount++;
	modifyCommentData(cID, g_newsFeedCommentCount);
	return (commentHeadStr + headStr + g_newsFeedCommentCount + midStr + tailStr);
}

function addCommentHtml(_commentSP,_commentID,_commentType,_commentActorID,_commentName,_commentSubID)
{
	var divCommentID = "C_"+_commentSP+"_"+_commentID;

	if($(divCommentID) == null) return;

	var commentCnt =  $(divCommentID).innerHTML;

  if( commentCnt ==""|| commentCnt == null) commentCnt = 0;

	var modCommentCnt = (commentCnt*1)+1;

	var divCommentClassNm = "edit comment_00";

	g_newsFeedCommentCount++;

 	var displayCnt = "";
 	if ((_commentSP == "myspace") && (_commentType == "photo" || _commentType == "note"))
 	{
 		divCommentClassNm = "edit comment_03";
 		if(modCommentCnt >= 1000) modCommentCnt = "999";
 		displayCnt = "";
	}else{
		if (modCommentCnt == 0) {
			divCommentClassNm = "edit comment_00";
			modCommentCnt = "";
		}	else if (modCommentCnt > 0 && modCommentCnt < 100) {
			divCommentClassNm = "edit comment_01";
		}	else if (modCommentCnt >= 100 && modCommentCnt < 1000) {
			divCommentClassNm = "edit comment_02";
		} else if (modCommentCnt >= 1000) {
			divCommentClassNm = "edit comment_02";
			modCommentCnt = "999";
		}
		displayCnt = modCommentCnt;
	}

	$(divCommentID).className = divCommentClassNm;
	$(divCommentID).innerHTML = displayCnt;
	$(divCommentID).onclick = function(){onBtnComment(_commentSP,modCommentCnt,_commentID,_commentType,_commentActorID,_commentName,_commentSubID);};

	modifyCommentData(_commentID, g_newsFeedCommentCount);
}
function retweetHtml(_retweetID)
{
	var divTwitterInfoID = "twitter_"+_retweetID;
	var divRetweetId = "retweet_"+_retweetID;

	if($(divTwitterInfoID) == null || $(divRetweetId) == null ) return;

	var divInfoHtml = $(divTwitterInfoID).innerHTML;
	var addHtml = '<p class="subject">'+ getString('IDS_WGT_BODY_RETWEETED_BY_YOU') + '</p>';

	$(divTwitterInfoID).innerHTML = divInfoHtml + addHtml;
	$(divRetweetId).className = "edit retweeted";
	$(divRetweetId).onclick = function() {};

	modifyData(_retweetID);
}

function modifyCommentData(cID, count){
	var i;
	for(i=0; i<REQUEST_MAX_COUNT; i++){
		if (g_aID[i] == cID) {
			g_aCommentsCount[i] = count;
			saveNewsFeed();
			return;
		}
	}		
}
function modifyData(id){
	var i;
	for(i=0; i<REQUEST_MAX_COUNT; i++){
		if (g_aID[i] == id) {
			g_aForwardable[i] = "done";
			saveNewsFeed();
			return;
		}
	}
}
function replaceURLWithHTMLLinks(text) {
	/*
	var exp = /(\b(http(s)?):\/\/[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|!:,.;]*[^&gt;])/ig;
	var result = text.replace(exp,"<a href=\"javascript:;\" onclick=\"showMoveToTwitterWAP('$1');\"><font color=#00ccff><u>$1</u></font></a>");
	return "<p class=\"subject\">" + result + "</p>";
	*/

	var tmpStr = replaceAll(text,'&gt;','>');
	var exp = /(\b(http(s)?):\/\/[-A-Z0-9+&@#\/%?=~_|!:,.;]*\S*[-A-Z0-9+&@#\/%=~_|])/ig;
	var result = tmpStr.replace(exp,"<a href=\"javascript:;\" onclick=\"showMoveToTwitterWAP('$1');\"><font color=#00ccff><u>$1</u></font></a>");
	return "<p class=\"subject\">" + result + "</p>";
}
ÿÿDCB:   ®     
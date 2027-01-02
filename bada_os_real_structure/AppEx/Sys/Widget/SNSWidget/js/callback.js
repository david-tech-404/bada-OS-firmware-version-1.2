function checkSession()
{    
	if ( g_bNoSimCard ) {
		return;
	}
	
    updateLoginInfo();
    
	if (!globals.SessionKey || null == globals.SessionKey || "" == globals.SessionKey || "undefined" == globals.SessionKey )
    {
        gotoLoginPage();
    }
    else
    {
        pageInit(); 
    }
}

function pageInit()
{
    if( g_firstPageInit==null ) g_firstPageInit = true;
    
    
    showNewsFeed();
	

}

function showNewsFeed() {

	if ($("divMain").style.display == "none") {
		$("divUpdate").style.display = "none";
		$("divComment").style.display = "none";
		$("divMain").style.display = "block";
		resize(g_idleWidth, g_idleHeight);
	}
	if (!g_isLoginFacebook && !g_isLoginMyspace && !g_isLoginTwitter) {
		$("updatedNumber").innerHTML = "(0)";
		$("settingDis").style.display = "block";
		$("refresh_dis").style.display = "block";
		$("divRegister").style.display = "block";
		$("divNewsfeed").style.display = "none";
		$("showMore").style.display = "none";
		$("loading").style.display = "none";
		$("divNewsfeed").innerHTML = "";
		
		return;
	} else {
		if (!g_isShownFacebook && !g_isShownMyspace && !g_isShownTwitter) {
			g_isShownFacebook = g_isLoginFacebook;
			g_isShownMyspace = g_isLoginMyspace;
			g_isShownTwitter = g_isLoginTwitter;
		}
		$("divRegister").style.display = "none";
		$("settingDis").style.display = "none";
		$("refresh_dis").style.display = "none";		
		$("divNewsfeed").style.display = "block";
	}
	initNewsfeed();
    getNewsFeed();
}
    
function gotoLoginPage()
{
    if( g_firstPageInit==null ) g_firstPageInit = true;

	
    $("divUpdate").style.display = "none";
	$("divComment").style.display = "none";
	$("divMain").style.display = "block";
	$("divRegister").style.display = "block";
	$("settingDis").style.display = "block";
	$("refresh_dis").style.display = "block";	
	$("divNewsfeed").style.display = "none";
	$("showMore").style.display = "none";
	$("loading").style.display = "none";
	
	resize(g_idleWidth, g_idleHeight);

	g_isLoginFacebook = false;
	g_isLoginMyspace = false;
	g_isLoginTwitter = false;
	g_isShownFacebook = false;
	g_isShownMyspace = false;
	g_isShownTwitter = false;

}
	
function gotoIdlePage()
{
	if( globals.isRunning ) goCancel();
	pageInit();
	$("divMain").style.display = "block" ;
}

function getKeyResolve() 
{
	if (globals.isRunning) { setTimeout(function(){getKeyResolve();},1000); return; }
	
	globals.isRunning = true;
	globals.needRetry = true;
	globals.runningMethod = getKeyResolve;

	if( !getSimInfo()) {
		g_bNoSimCard = true ;
	    showNetworkAccessError(true);
	    return;
	}
    try
    {
      globals.PersistKey = widget.SNS.readSNSKey(); 	
    }
    catch ( e ) { }
    
    var splist = "";
    if (g_isLoginFacebook) {
    	splist = "facebook;";
	}
	if (g_isLoginMyspace) {
		splist = splist + "myspace;";
	}
	if (g_isLoginTwitter) {
		splist = splist + "twitter;";
	}

	splist = splist.substring(0, splist.length - 1);
	
	var body =  "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>";
		body += "<Request Method=\"resolve\" >";                               
		body += "<PersistKey Value=\""+globals.PersistKey+"\" />";
		body += "<SessionKey Type=\"APIF\" />";
		body += "<ApplicationKey Value=\""+g_app+"\"/>";
		body += "<CryptSessionKey Use=\"true\" Type=\"SHA1\" />";
		body += "<RemoteLoginInfo Verbose=\"true\" IncludeProfile=\"" + splist + "\" />";
		body += "</Request>";
  
	var rURL = globals.secureAddress;  
	rURL += "/multisp/auth/key";	
	getXMLHTTPRequestPost( rURL, callKeyResolve, body, 'OFF' );	
}

function callKeyResolve( result ) 
{
  	var fb_find = false;
	globals.isRunning = false;
	var dom = null;
	
	if ( result.status == '400' ) 
	{
		var errorlist = result.xmldom.getElementsByTagName( "Response" );
		if ( errorlist.length > 0 )
		{
			for ( var i=0; i<errorlist.length; i++ ) 
			{
				dom = errorlist.item( i );
				try {
					var Session_Key = dom.getAttribute( "SessionKey" );
				}
				catch ( e ) { Session_Key = ""; }
				try {
					var Credential_Key = dom.getElementsByTagName("CryptSessionKey" )[0].getAttribute( "Value" );
				}
				catch ( e ) { Credential_Key = ""; }
			}
			if ( Session_Key != null ) {   saveSession( Session_Key ); }
			
			if ( Credential_Key != null ) {
				globals.credentialKey = Credential_Key;
				
			}
		}
	}
	else 
	{
		if ( result.status == 'ok' ) 
		{
			var loginlist = result.xmldom.getElementsByTagName( "Response" );
			if (loginlist.length > 0)
			{
				for ( var i = 0; i < loginlist.length; i++ ) 
				{
					dom = loginlist.item( i );
					try {
						var errCode = dom.getAttribute( "ErrCode" );
					}
					catch ( e ) { errCode = ""; }
					try {
						var Session_Key = dom.getAttribute( "SessionKey" );
					}
					catch ( e ) { Session_Key = ""; }
					try {
						var Credential_Key = dom.getElementsByTagName("CryptSessionKey" )[0].getAttribute( "Value" );
					}
					catch ( e ) { Credential_Key = ""; }
				}
				
				if ( errCode != null ) {
					globals.isRunning = false;
					if (!g_bAutoRefreshing) {
						showServerError(errCode);
						
						
					}
					return; 
				}
				      			
				try
	 			{
					var serverUrl = dom.getElementsByTagName( "Server" )[0].getAttribute( "Addr" );
					globals.normalAddress = "http://" + serverUrl;
				}
				catch ( e ) { 
globals.normalAddress = "http://snsgw.samsungmobile.com:80"; 

				}
      			
				var loginInfo = dom.getElementsByTagName( "RemoteLoginInfo" );
				var info = new Array(loginInfo.length);
				for ( var j=0; j < loginInfo.length; j++ )
				{
					var SP = loginInfo[j].getAttribute( "SP" );
					var peopleID = loginInfo[j].getAttribute( "LoginPeopleID" );
					var loginName = loginInfo[j].getAttribute( "LoginUserName" );
					var displayName = loginInfo[j].getAttribute( "DisplayName" );
					var photoURL = loginInfo[j].getElementsByTagName( "ProfilePhoto" )[0].getAttribute( "URL" );
					var mkey = "";
					var tempmKey = "";
					if ( SP == "myspace" ) {
						globals.MSID = peopleID;
						try {
							tempmKey = loginInfo[j].getAttribute("Context");
							globals.mKey = tempmKey.substring(tempmKey.indexOf("=") + 1, tempmKey.length);
							mkey = globals.mKey;
						}
						catch (e) {
							tempmKey = "";
							globals.mKey = "";
						}
					}

					if(SP == "twitter")
						globals.TWID = peopleID;
					
					info[j] = SP + "|&&|" + "1" + "|&&|" + loginName + "|&&||&&|" + Session_Key + "|&&|" + Credential_Key 
					 + "|&&|" + peopleID + "|&&|" + displayName + "|&&|" + photoURL + "|&&|" 
					 + globals.normalAddress + "|&&|" + mkey;
					
					sendLoginInfo(SP, info[j]);
				}
	
				if ( Session_Key != null ) { saveSession( Session_Key ); }
				
				if ( Credential_Key != null ) {
					globals.credentialKey = Credential_Key;
					
				}
			
				if( globals.methodBefKeyResolve != null )
				{
                    globals.isRunning = false; 
	                globals.methodBefKeyResolve.call();
	                globals.methodBefKeyResolve = null;
	            }
									    
				return;
			}	
		}		
	}
	
}

function getNewsFeed() 
{
	goCancel();
	globals.isRunning = true;
	globals.needRetry = true;
	g_callNewsFeedIsRunning = true;
	globals.runningMethod = getNewsFeed;
	var cryptKey = getSHA1("/multisp/activity.retrieve");
	var body  = "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>";
	body += "<Request Method=\"retrieve\" SessionKey=\"" + globals.SessionKey + "\" CryptKey=\"" + cryptKey + "\">";
	body += "<FullText Value=\"full\"/>";
	if(g_newsFeedCount == 0){
		body += "<Response StartOffset=\"1\" MaxCount=\""+REQUEST_MAX_COUNT+"\"/>";
	}
	else{
		body += "<Response StartOffset=\"" + (g_newsFeedCount*REQUEST_MAX_COUNT+1) + "\" MaxCount=\""+REQUEST_MAX_COUNT+"\" StartContext=\"" + g_NewsFeedStartContext + "\" />";
	}
	if (!g_isShownFacebook && !g_isShownMyspace && !g_isShownTwitter) {
		return;
	}
		
	if (g_isShownFacebook) {
		body += "<People ID=\"owner\" SP=\"facebook\" />";
	}
	if (g_isShownMyspace) {
		body += "<People ID=\"owner\" SP=\"myspace\" />";
	}
	if (g_isShownTwitter) {
		body += "<People ID=\"owner\" SP=\"twitter\" />";
	}

	body += "</Request>";
	var rURL = globals.normalAddress; 
	rURL += "/multisp/activity";
	showRefreshAnimation( true ) ;
	getXMLHTTPRequestPost(rURL,callNewsFeed,body,'OFF');
}
function callNewsFeed( result ) {
	var hasNext="";
	var sessionList="";
	var errCode="";
	var sessionKey="";
	var activityList="";
	var activityType="";
	var ID="";
	var SP="";
	var actTime="";
	var iconURL="";
	var commentsCount="";
	var content="";
	var actorID="";
	var actorType="";
	var displayName="";
	var profilePhotoURL="";
	var attachType="";
	var attachName="";
	var propertyName1="";
	var propertyText1="";
	var propertyName2="";
	var propertyText2="";
	var albumID="";
	var albumName="";
	var caption="";
	var description="";
	var mediaHref="";
	var mediaType="";
	var mediaSrc="";
	var thumbnailURL="";
	var applicationName="";
	var tmpInt=0;	
	var T="";
	var forwardable="";
	var commentable="";
	var commentTargetID="";
	var comType="";
	var noteID="";
	var dom=null;
	var roop = new Array();
	
	if ( result.status == 'ok' ) {
		sessionList = result.xmldom.getElementsByTagName( "Response" );
		for ( var i=0; i< sessionList.length; i++ ) {
			dom = sessionList.item( i );
			try {
				errCode = dom.getAttribute( "ErrCode" ); 		
			}
			catch (e) {
				errCode = "";
			}
			try {
				sessionKey = dom.getAttribute( "SessionKey" );
			}
			catch (e) {
				sessionKey = "";
			}
			try {
				hasNext = dom.getAttribute("HasNext");
				g_newsFeedNext = hasNext;
			} 
			catch (e) {
				hasNext = "";
			}
			try {
				g_NewsFeedStartContext = dom.getAttribute("StartContext");
			}
			catch (e) {
				g_NewsFeedStartContext = "";
			}			
		}
		if ( errCode != null ) {
			globals.isRunning = false;
			g_callNewsFeedIsRunning = false;
			if (!g_bAutoRefreshing) {
				showServerError(errCode);
			}
			return; 
		}
		else{
			if (g_newsFeedCount == 0) {
				$("divNewsfeed").innerHTML = "";
			}
				
			g_newsFeedCount++;
			if (!g_showMoreFlag) {
				if (g_newsFeedCount > 1) {
					g_newsFeedCount = 0;
					globals.isRunning = false;
					return;
				}
			}
			activityList = result.xmldom.getElementsByTagName( "Activity" );
			if(g_newsFeedCount == 1)
			     g_activityNumber = activityList.length;
			if ( activityList.length > 0 ){
				var activityHtml = "";
			
				if (g_newsFeedCount == 1) {
					roop[roop.length] = "<ul>";
					$("showMore").style.color = "#c02e95";
				}

					for ( var i=0; i< activityList.length; i++ ){
						activityHtml = "";
						dom = activityList.item( i );
						try {
							ID = dom.getAttribute("ID");
						} 
						catch (e) {
							ID = "";
						}
						try {
							SP = dom.getAttribute("SP");
						}
						catch (e) {
							SP = "";
						}
						try {
							comType = dom.getAttribute("CommentType");
						} 
						catch (e) {
							comType = "";
						}
						try {
							commentTargetID = dom.getAttribute("CommentTargetID");
						} 
						catch (e) {
							commentTargetID = "";
						}
						try {
							commentable = dom.getAttribute("Commentable");
						}
						catch (e) {
							commentable = "";
						}
						if (SP == "twitter") {
							try {
								forwardable = dom.getAttribute("Forwardable");
							} 
							catch (e) {
								forwardable = "";
							}
						}
						try {
							actTime = dom.getAttribute("ActTime");
							actTime = replaceAll(actTime,'&','&amp;');
							T = calcTime(actTime);
						}
						catch (e) {
							actTime = "";
						}
						try {
							iconURL = dom.getAttribute("IconURL");
						}
						catch (e) {
							iconURL = "";
						}
						if (SP != "twitter") {
							try {
								commentsCount = dom.getAttribute("CommentsCount");
							} 
							catch (e) {
								commentsCount = "";
							}
						}
						try {
							content =  dom.getElementsByTagName( "Content" ).item(0).firstChild.nodeValue;
							if (SP == "myspace") {
								content = replaceAll(content,'&','&amp;');
								content = replaceAll(content, '< ', '&lt;');
								content = replaceAll(content, '<', '&lt;');
								content = replaceAll(content,'>','&gt;');
							}
							else if(SP == "me2day" || SP == "plurk") {
								;
							}
							else {
								content = replaceAll(content,'&','&amp;');
								content = replaceAll(content, '<', '&lt;');
								content = replaceAll(content,'>','&gt;');
							}
						}
						catch (e) {
							content = "";
						}
						try {
							actorID = dom.getElementsByTagName("Actor")[0].getAttribute("ID");
						} 
						catch (e) {
							actorID = "";
						}
						try {
							actorType = dom.getElementsByTagName("Actor")[0].getAttribute("Type");
						} 
						catch (e) {
							actorType = "";
						}
						try{
							displayName = dom.getElementsByTagName( "Actor" )[0].getAttribute( "DisplayName" ); 		
						}
						catch (e) {
							displayName = "";
						}
						try{
							profilePhotoURL = dom.getElementsByTagName( "ProfilePhoto" )[0].getAttribute( "URL" ); 		
						}
						catch (e) {
							profilePhotoURL = "";
						}
						try{
							albumID = dom.getElementsByTagName( "Attachment" )[0].getAttribute( "AlbumID" );
						}
						catch (e) {
							albumID = "";
						}
						try{
							albumName = dom.getElementsByTagName( "Attachment" )[0].getAttribute( "AlbumName" );
						}
						catch (e) {
							albumName = "";
						}
						try{
							thumbnailURL = dom.getElementsByTagName( "Media" )[0].getAttribute( "ThumbnailURL" ); 		
						}
						catch (e) {
							thumbnailURL = "";
						}
						try{
							propertyName1 = dom.getElementsByTagName( "Property" )[0].getAttribute( "Name" );
						}
						catch (e) {
							propertyName1 = "";
						}
						try{
							propertyText1 = dom.getElementsByTagName( "Property" )[0].getAttribute( "Text" );
						}
						catch (e) {
							propertyText1 = "";
						}
						try{
							propertyName2 = dom.getElementsByTagName( "Property" )[1].getAttribute( "Name" );
						}
						catch (e) {
							propertyName2 = "";
						}
						try{
							propertyText2 = dom.getElementsByTagName( "Property" )[1].getAttribute( "Text" );
						}
						catch (e) {
							propertyText2 = "";
						}						
						try{
							attachType = dom.getElementsByTagName( "Attachment" )[0].getAttribute( "Type" ); 		
						}
						catch (e) {
							attachType = "";
						}
						try{
							attachName = dom.getElementsByTagName( "Attachment" )[0].getAttribute( "Name" ); 		
						}
						catch (e) {
							attachName = "";
						}
						try{
							caption = dom.getElementsByTagName( "Caption" ).item(0).firstChild.nodeValue;
						}
						catch (e) {
							caption = "";
						}
						try{
							description = dom.getElementsByTagName( "Description" ).item(0).firstChild.nodeValue;
						}
						catch (e) {
							description = "";
						}
						try{
							noteID = dom.getElementsByTagName( "Media" )[0].getAttribute( "NoteID" ); 		
						}
						catch (e) {
							noteID = "";
						}
						try{
							mediaType = dom.getElementsByTagName( "Media" )[0].getAttribute( "Type" ); 		
						}
						catch (e) {
							mediaType = "";
						}
						try{
							mediaHref = dom.getElementsByTagName( "Media" )[0].getAttribute( "Href" ); 		
						}
						catch (e) {
							mediaHref = "";
						}
						try{
							mediaSrc = dom.getElementsByTagName( "Media" )[0].getAttribute( "Src" ); 		
						}
						catch (e) {
							mediaSrc = "";
						}
						try{
							applicationName = dom.getElementsByTagName( "Application" )[0].getAttribute( "Name" ); 		
						}
						catch (e) {
							applicationName = "";
						}
						if (SP != "") {
						if (g_newsFeedCount == 1) {
							g_aID[i] = ID;
							g_aSP[i] = SP;
							g_aCommentType[i] = comType;
							g_aCommentTargetID[i] = commentTargetID;
							g_aCommentable[i] = commentable;
							g_aForwardable[i] = forwardable;
							g_aActTime[i] = actTime;
							g_aIconURL[i] = iconURL;
							g_aCommentsCount[i] = commentsCount;
							g_aContent[i] = content;
							g_aActorID[i] = actorID;
							g_aActorType[i] = actorType;
							g_aDisplayName[i] = displayName;
							g_aProfilePhotoURL[i] = profilePhotoURL;
							g_aAttachAlbumID[i] = albumID;
							g_aAttachAlbumName[i] = albumName;
							g_aThumbnailURL[i] = thumbnailURL;
							g_aPropertyName1[i] = propertyName1;
							g_aPropertyText1[i] = propertyText1;
							g_aPropertyName2[i] = propertyName2;
							g_aPropertyText2[i] = propertyText2;
							g_aAttachType[i] = attachType;
							g_aAttachName[i] = attachName;
							g_aCaption[i] = caption;
							g_aDescription[i] = description;
							g_aNoteID[i] = noteID;
							g_aMediaType[i] = mediaType;
							g_aMediaHref[i] = mediaHref;
							g_aMediaSrc[i] = mediaSrc;
							g_aApplicationName[i] = applicationName;
						}

							if (SP == "facebook") {
							if (!g_showMoreFlag) {
								if(g_fbfirstNewsFeedCheck == 0){
									g_fbfirstNewsFeedCheck = 1;
									if (g_fbActivityID == "") {
										g_tmpfbActivityID = ID;
										g_fbActivityID = ID;
										g_fbUpdatedNewsFeed=1;
										g_lastestNewsFeedCount++;
									}
									else{
										g_tmpfbActivityID = ID;
										if (g_fbActivityID != ID) {
											g_fbNewsFeedFlag = 0;
											g_fbUpdatedNewsFeed=1;
											g_lastestNewsFeedCount++;
										}
										else
											g_fbNewsFeedFlag = 1;
									}
								}
								else{
									if (g_fbActivityID == ID) {
										g_fbNewsFeedFlag = 1;
									}
									if (g_fbActivityID != ID) {
										if (g_fbNewsFeedFlag == 0) {
											g_fbUpdatedNewsFeed=1;
											g_lastestNewsFeedCount++;
										}
									}
								}
							}
								roop[roop.length] = makeFacebookHtml(activityHtml, profilePhotoURL, actorID, commentsCount, displayName, attachType, mediaType, content, description, propertyName1, propertyText1, propertyName2, propertyText2, iconURL, T, albumID, albumName, thumbnailURL, applicationName, attachName, mediaHref, caption, ID, commentable, mediaSrc, actorType);
								g_fbUpdatedNewsFeed=0;
							}
							else if(SP == "myspace"){
							if (!g_showMoreFlag) {
								if(g_msfirstNewsFeedCheck == 0){
									g_msfirstNewsFeedCheck = 1;
									if (g_msActivityID == "") {
										g_tmpmsActivityID = ID;
										g_msActivityID = ID;
										g_msUpdatedNewsFeed=1;
										g_lastestNewsFeedCount++;
									}
									else{
										g_tmpmsActivityID = ID;
										if (g_msActivityID != ID) {
											g_msNewsFeedFlag = 0;
											g_msUpdatedNewsFeed=1;
											g_lastestNewsFeedCount++;
										}
										else
											g_msNewsFeedFlag = 1;
									}
								}
								else{
									if (g_msActivityID == ID) {
										g_msNewsFeedFlag = 1;
									}
									if (g_msActivityID != ID) {
										if (g_msNewsFeedFlag == 0) {
											g_msUpdatedNewsFeed=1;
											g_lastestNewsFeedCount++;
										}
									}
								}
							}
								roop[roop.length] = makeMyspaceHtml(activityHtml, commentsCount, attachType, mediaType, profilePhotoURL, displayName, content, thumbnailURL, T, actorID, commentTargetID, comType, commentable, noteID, albumID);
								g_msUpdatedNewsFeed=0;
							}
							else if(SP == "twitter"){
							if (!g_showMoreFlag) {
								if(g_twfirstNewsFeedCheck == 0){
									g_twfirstNewsFeedCheck = 1;
									if (g_twActivityID == "") {
										g_tmptwActivityID = ID;
										g_twActivityID = ID;
										g_twUpdatedNewsFeed=1;
										g_lastestNewsFeedCount++;
									}
									else{
										g_tmptwActivityID = ID;
										if (g_twActivityID != ID) {
											g_twNewsFeedFlag = 0;
											g_twUpdatedNewsFeed=1;
											g_lastestNewsFeedCount++;
										}
										else
											g_twNewsFeedFlag = 1;
									}
								}
								else{
									if (g_twActivityID == ID) {
										g_twNewsFeedFlag = 1;
									}
									if (g_twActivityID != ID) {
										if (g_twNewsFeedFlag == 0) {
											g_twUpdatedNewsFeed=1;
											g_lastestNewsFeedCount++;
										}
									}
								}
							}
								roop[roop.length] = makeTwitterHtml(activityHtml, profilePhotoURL, actorID, T, displayName, content, ID, forwardable);
								g_twUpdatedNewsFeed=0;
							}
							else{
								globals.isRunning = false;
								return;
							}

						}
						else{
							globals.isRunning = false;
							return;
						}
					}
					var html_newsfeed = $("divNewsfeed").innerHTML;
					if (html_newsfeed == null || html_newsfeed == "") {
						roop[roop.length] = "</ul>";
						$("divNewsfeed").innerHTML = roop.join('');
					}
					else{
						html_newsfeed = html_newsfeed.substring(0,html_newsfeed.length - "</ul>".length);
						roop[roop.length] = "</ul>";
						$("divNewsfeed").innerHTML = html_newsfeed + roop.join('');
					} 				
				
				if (!g_callNewsFeedIsRunning) {
					globals.isRunning = false;
					return;
				}
				
				if (g_newsFeedCount == 1) {
					$('content').scrollTop = 0;
					$("showMore").style.display = "none";
					if(g_activityNumber > 8)
						g_activityNumber = 8;
						
					saveNewsFeed();
					g_fbActivityID = g_tmpfbActivityID;
					g_msActivityID = g_tmpmsActivityID;
					g_twActivityID = g_tmptwActivityID;

					g_fbfirstNewsFeedCheck = 0;
					g_msfirstNewsFeedCheck = 0;
					g_twfirstNewsFeedCheck = 0;
					$("updatedNumber").innerHTML = "(" + g_lastestNewsFeedCount + ")";
					g_lastestNewsFeedCount = 0;
					stopRefreshAnimation();
					$('divNewsfeed').scrollTop = 0;

					if (hasNext == "false") {
						g_newsFeedCount = 0;
						$("showMore").style.display = "none";
					}
					else {
						if($("divRegister").style.display == "block")
							$("showMore").style.display = "none";
						else
							$("showMore").style.display = "block";
					}

				}

				else if (g_newsFeedCount == 4){
					stopLoadingAnimation();
					$("showMore").style.display = "none";
					stopRefreshAnimation();
				}
				else {
					if (hasNext == "false") {
						stopLoadingAnimation();
						$("showMore").style.display = "none";
						stopRefreshAnimation();
					}
					else {
						stopLoadingAnimation();
						$("showMore").style.display = "block";
						stopRefreshAnimation();
					}
				}
			}
			else {
				if($("showMore").style.display == "block")
					$("showMore").style.display = "none";
				initNewsfeed();
				stopLoadingAnimation();
				stopRefreshAnimation();
				$("updatedNumber").innerHTML = "(" + g_lastestNewsFeedCount + ")";
			}
		}
	}
	else {
		globals.isRunning = false;
		g_callNewsFeedIsRunning = false;
		if (!g_bAutoRefreshing) {
			showServiceNA();
		}
		return;
	}
	globals.isRunning = false;
	g_callNewsFeedIsRunning = false;
	if( g_firstPageInit ) {
	    UPGRADE.init();
	    g_firstPageInit = false;
	}
}

function getDeepLinkURL( sp, targetURL )
{
	if (globals.isRunning) return;
	
	globals.isRunning = true;
	globals.needRetry = true;
	globals.runningMethod = getDeepLinkURL;
	
	var uri = "/" + sp + "/serviceprovider/deeplink";
	var cryptKey = getSHA1(uri + ".get");

	var body =  "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>";
		body += "<Request Method=\"get\" Timeout=\"5000\" SessionKey=\""+globals.SessionKey+"\" CryptKey=\""+cryptKey+"\">";
		body += "<Link URL=\""+targetURL+"\" />";
		body += "</Request>";

	var rURL = globals.normalAddress; 
	rURL += uri;
	getXMLHTTPRequestPost(rURL,callDeepLinkURL,body,'OFF');
}

function callDeepLinkURL( result ) 
{
	var deepLinkURL = "";
	var dom=null;
	var ErrCode=null;
	var Session_Key=null;
	
	if ( result.status == 'ok' )
	{	
		var itemlist = result.xmldom.getElementsByTagName( "Response" );
		if ( itemlist.length > 0 )
		{
			for ( var i=0;  i< itemlist.length && i<10; i++ )
			{
				dom = itemlist.item( i );   
				ErrCode = dom.getAttribute( "ErrCode" ); 		
				Session_Key = dom.getAttribute( "SessionKey" );
			}		
		}
		if ( Session_Key != null ) {	saveSession( Session_Key ); }

		if ( ErrCode == null )
		{
		    var itemlist = result.xmldom.getElementsByTagName( "Link" );
		    if ( itemlist.length > 0 )
		    {
					dom = itemlist.item( 0 ); 
					deepLinkURL = dom.getAttribute( "URL" ); 
			}
		}
	}
	else
	{
		globals.isRunning = false;
		return;
	}
	
	if ( deepLinkURL == null || deepLinkURL == "" ) 
	{
		deepLinkURL = "http://m.facebook.com" ; 
	}			
	try 
	{
		widget.openURL( deepLinkURL ) ;
	}
	catch ( e )
	{
		window.open( deepLinkURL ) ;
	}
	globals.isRunning = false;
}


function setUserStatus()
{
	
	goCancel();
	var status = $('updateText').value;
	status = replaceAll(status,'&','&amp;');
	if (g_myspaceChecked)
		status = replaceAll(status, '<', '&lt; ');
	else 
		status = replaceAll(status, '<', '&lt;');
	status = replaceAll(status,'>','&gt;');
	
    globals.isRunning = true;
    globals.needRetry = false;
	globals.runningMethod = setUserStatus;
	
	var cryptKey = getSHA1("/multisp/people/profile.set");
		 
    var body =  "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>";
        body += "<Request Method=\"set\" SessionKey=\"" + globals.SessionKey + "\" CryptKey=\"" + cryptKey + "\">";
  	    
		if (g_facebookChecked) {
			body += "<People ID=\"owner\" SP=\"facebook\" />";
		}
		if (g_myspaceChecked) {
			body += "<People ID=\"owner\" SP=\"myspace\" />";
		}
		if (g_twitterChecked) {
			body += "<People ID=\"owner\" SP=\"twitter\" />";
		}

  	    
        body += "<Status>" + status + "</Status>";
  	    body += "</Request>";
  	
    var rURL = globals.normalAddress;
    rURL += "/multisp/people/profile";

	getXMLHTTPRequestPost(rURL,callUserStatus,body,'OFF');
}


function callUserStatus( result ) 
{
	removePopUp();
	var dom=null;
	
	if ( result.status == 'ok' || result.status == '400')
	{
		var itemlist = result.xmldom.getElementsByTagName( "Response" );
		if ( itemlist.length > 0 )
		{
			var sp = "";
			for ( var i=0;  i< itemlist.length && i<10; i++ )
			{
				dom = itemlist.item( i );   
				var ErrCode = dom.getAttribute( "ErrCode" ); 		
				var ErrSubCode = dom.getAttribute( "ErrSubCode" );
				var Session_Key = dom.getAttribute( "SessionKey" );
				var people = dom.getElementsByTagName( "People" );
			}
			if ( people != null) {
				for ( var j = 0;  j< people.length; j++ ) {
					dom = people.item( j ); 
					try {
						sp += dom.getAttribute("SP");
					}
						catch (e) {
					}
				}
			}
		}
		if ( ErrCode != null )
		{
			if (ErrCode == '3240'|| ErrCode == '3243') {			
				var errSP = dom.getAttribute( "ErrSP" );
				if (errSP == null || errSP.trim().length == 0) {
					if (ErrSubCode == '32401') {
						showPermissionDeny();
					} else if (ErrSubCode == '32403') {
						showCallLimitExceed();
					} else {
						showServiceNA();
					}
				} else {
					var message = getString('IDS_WGT_POP_FAILED_TO_UPDATE_STATUS') + "<br>";
					if (ErrSubCode == '32401') {
						message += getString('IDS_WGT_POP_PERMISSION_DENIED') + "<br>";
					} else if (ErrSubCode == '32403') {
						message += getString('IDS_WGT_POP_CALL_LIMIT_EXCEEDED') + "<br>";
					}
					var updateCnt = 0;
					if (g_facebookChecked) {
						if (errSP.indexOf("facebook") > -1) {
							message += "<br>- " + getString('IDS_PB_BODY_FACEBOOK');
						} else {
							updateCnt++;
						}
					}
					if (g_myspaceChecked) {
						if (errSP.indexOf("myspace") > -1) {
							message += "<br>- " + getString('IDS_PB_BODY_MYSPACE');
						} else {
							updateCnt++;
						}
					}
					if (g_twitterChecked) {
						if (errSP.indexOf("twitter") > -1) {
							message += "<br>- " + getString('IDS_PB_BODY_TWITTER');
						} else {
							updateCnt++;
						}
					}
					if (updateCnt == 0) {
						createPopUp(message, getString('IDS_ST_BODY_OK'), removePopUp);
						return;			
					} else {
						createPopUp(message, getString('IDS_ST_BODY_OK'), 
										function() { removePopUp(); hideStatusUpdate(); });
					}
					initNewsfeed();
					getNewsFeed();
				}
			} else {
				showServerError(ErrCode);
			}
		}
		else
		{
			var message = getString('IDS_WGT_POP_FAILED_TO_UPDATE_STATUS') + "<br>";
			
			var failCnt = 0;
			if (g_facebookChecked && sp.indexOf("facebook") < 0) {
				message += "<br>- " + getString('IDS_PB_BODY_FACEBOOK');
				failCnt++;
			}
			if (g_myspaceChecked && sp.indexOf("myspace") < 0) {
				message += "<br>- " + getString('IDS_PB_BODY_MYSPACE');
				failCnt++;
			}
			if (g_twitterChecked && sp.indexOf("twitter") < 0) {
				message += "<br>- " + getString('IDS_PB_BODY_TWITTER');
				failCnt++;
			}

			if (failCnt >= 3) {
				createPopUp(message, getString('IDS_ST_BODY_OK'), removePopUp);
				return;			
			} else if (failCnt > 0) {
				createPopUp(message, getString('IDS_ST_BODY_OK'), 
								function() { removePopUp(); hideStatusUpdate(); });
			} else {
				hideStatusUpdate();		
			}
			initNewsfeed();
			getNewsFeed();
	    }
	}
	else
	{
		showServiceNA();
	}
		
}
function getCommentList(sp, id, type){
	goCancel();
	globals.isRunning = true;
	globals.needRetry = true;
	globals.runningMethod = function() {getCommentList(sp, id, type)};
	g_commentListCount++;
	var rURL = globals.normalAddress; 
	var cryptKey ="";
	if (sp == "facebook") {
		cryptKey = getSHA1("/facebook/comment.retrieve");
		rURL += "/facebook/comment";
	}
	else if (sp == "myspace") {
		cryptKey = getSHA1("/myspace/comment.retrieve");
		rURL += "/myspace/comment";
	}
	else {}
	var body  = "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>\
	<Request Method=\"retrieve\" SessionKey=\"" + globals.SessionKey + "\" CryptKey=\"" + cryptKey + "\">";
	if (sp == "facebook") {
		body += "<Target ID=\"" + id + "\" Type=\"activity\"/>";
	}
	else if (sp == "myspace") {
		body += "<Target ID=\"" + id + "\" AuthorID=\"" + g_commentActorID + "\" Type=\"" + type + "\"/>";
	}
	else {}
	if(g_commentListCount == 1){
		body += "<Response StartOffset=\"1\" MaxCount=\""+REQUEST_MAX_COUNT+"\"/>";
	}
	else{
		body += "<Response StartOffset=\"" + (((g_commentListCount-1)*REQUEST_MAX_COUNT) + 1) + "\" MaxCount=\""+REQUEST_MAX_COUNT+"\" StartContext=\"" + g_CommentStartContext + "\" />";
	}

	body += "</Request>";
	getXMLHTTPRequestPost(rURL,callCommentList,body,'OFF');
}
function callCommentList(result){
	var hasNext="";
	var sessionList="";
	var errCode="";
	var sessionKey="";
	var commentList="";
	var tmpCommentCount=0;
	var createTime="";
	var content="";
	var commenterName="";
	var profilePhotoURL="";
	var T="";
	var commentHtml = "";
	var html_comment="";
	var dom=null;
	var roop = new Array();
	
	if ( result.status == 'ok' ) {
		sessionList = result.xmldom.getElementsByTagName( "Response" );
		for ( var i=0; i< sessionList.length; i++ ) {
			dom = sessionList.item( i );
			try {
				errCode = dom.getAttribute( "ErrCode" ); 		
			}
			catch (e) {
				errCode = "";
			}
			try {
				hasNext = dom.getAttribute("HasNext");
			} 
			catch (e) {
				hasNext = "";
			}
			try {
				g_CommentStartContext = dom.getAttribute("StartContext");
			}
			catch (e) {
				g_CommentStartContext = "";
			}			
		}
		if ( errCode != null ) {
			globals.isRunning = false;
			showServerError(errCode);
			return; 
		}
		else{
			if (g_commentListCount == 0) $("divCommentList").innerHTML = "";
			if (g_commentListCount == 1) {
				roop[roop.length] = "<ul>";
			}
			
			commentList = result.xmldom.getElementsByTagName( "Comment" );

			if(commentList.length == 0){
				if (g_commentListCount == 1) {
					removePopUp();
					g_commentListCount = 0;
					g_commentCount = 0;
					$("commentNumber").innerHTML = getString('IDS_WGT_HEADER_COMMENTS') + '(' + g_commentCount + ')';
				}
				else {
					stopCommentLoadingAnimation();
					g_commentListCount = 0;
					g_commentCount = 0;
					
					if (g_commentCount < g_newsFeedCommentCount) {
						showCommentShowMore(true, 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS');
					}
					else {
						showCommentShowMore(false, 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS');
					}
				}

				return;
			}
			tmpCommentCount = commentList.length;
			g_commentCount += tmpCommentCount;
			
			if ( g_commentCount > 0 ){
				for ( var i=0; i< tmpCommentCount; i++ ){
					commentHtml = "";
					dom = commentList.item( i );
					try {
						createTime = dom.getAttribute("CreateTime");
						createTime = replaceAll(createTime,'&','&amp;');
						T = calcTime(createTime);
					}
					catch (e) {
						createTime = "";
					}
					try {
						content = dom.getElementsByTagName( "Content" ).item(0).firstChild.nodeValue;

						if( g_commentSP != "me2day")
						{
							content = replaceAll(content,'&','&amp;');
							content = replaceAll(content,'<','&lt;');
							content = replaceAll(content,'>','&gt;');
						}
					}
					catch (e) {
						content = "";
					}
					try{
						commenterName = dom.getElementsByTagName( "Commenter" )[0].getAttribute( "Name" ); 		
					}
					catch (e) {
						commenterName = "";
					}
					try{
						profilePhotoURL = dom.getElementsByTagName( "ProfilePhoto" )[0].getAttribute( "URL" ); 		
					}
					catch (e) {
						profilePhotoURL = "";
					}
					roop[roop.length] = makeCommentListView(commentHtml, T, content, commenterName, profilePhotoURL);

				}
				
				html_comment = $("divCommentList").innerHTML;
				if (html_comment == null || html_comment == "") {
					roop[roop.length] = "</ul>";
					$("divCommentList").innerHTML = roop.join('');
				}
				else{
					html_comment = html_comment.substring(0,html_comment.length - "</ul>".length);
					roop[roop.length] = "</ul>";
					$("divCommentList").innerHTML = html_comment + roop.join('');
				}
				
				if(g_commentListCount == 1){

					removePopUp();
					$("commentNumber").innerHTML = getString('IDS_WGT_HEADER_COMMENTS') + '(' + g_commentCount + ')';
					
					if (hasNext != "true") {
						g_commentListCount = 0;
						if( g_commentCount < g_newsFeedCommentCount ){
							showCommentShowMore(true,'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS');
						}else{
							showCommentShowMore(false,'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS');
						}
					}
					showCommentShowMore(hasNext,'IDS_TW_SK3_SHOW_MORE');

				}

				else if(g_commentListCount == 4){
					stopCommentLoadingAnimation();
					$("commentNumber").innerHTML = getString('IDS_WGT_HEADER_COMMENTS') + '(' + g_commentCount + ')';
					g_commentListCount = 0;

					if( g_commentCount < g_newsFeedCommentCount ){
						showCommentShowMore(true,'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS');
					}else{
						showCommentShowMore(false,'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS');
					}
				}
				else{
					stopCommentLoadingAnimation();
					$("commentNumber").innerHTML = getString('IDS_WGT_HEADER_COMMENTS') + '(' + g_commentCount + ')';

					if (hasNext != "true") {
						g_commentListCount = 0;
						
						if( g_commentCount < g_newsFeedCommentCount ){
							showCommentShowMore(true,'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS');
						}else{
							showCommentShowMore(false,'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS');
						}
					}
					showCommentShowMore(hasNext,'IDS_TW_SK3_SHOW_MORE');

				}
			}
			else {
				removePopUp();
				globals.isRunning = false;
				return;
			}
		}
	}
	else {
		removePopUp();
		globals.isRunning = false;
		return;
	}
}
function getRetweet(id){
	goCancel();
	globals.isRunning = true;
	globals.needRetry = true;
	globals.runningMethod = function() {getRetweet(id)};
	var cryptKey = getSHA1("/twitter/activity.forward");
	var body  = "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>\
	<Request Method=\"forward\" SessionKey=\"" + globals.SessionKey + "\" CryptKey=\"" + cryptKey + "\">\
	<Activity ID=\"" + id + "\"/>\
	<Target ID=\"all\"/>\
	<Forward Type=\"retweet\"/>\
	</Request>";
	var rURL = globals.normalAddress;
	rURL += "/twitter/activity";
	showRefreshAnimation( true ) ;
	getXMLHTTPRequestPost(rURL,callRetweet,body,'OFF');
}

function callRetweet(result){
	var ID="";
	var createTime="";
	var tmpStartContext="";
	var sessionList=null;
	var errCode=null;
	var sessionKey=null;
	var activityList=null;
	var dom=null;
	
	if ( result.status == 'ok' ) {
		sessionList = result.xmldom.getElementsByTagName( "Response" );
		for ( var i=0; i< sessionList.length; i++ ) {
			dom = sessionList.item( i );
			try {
				errCode = dom.getAttribute( "ErrCode" ); 		
			}
			catch (e) {
				errCode = "";
			}
			try {
				sessionKey = dom.getAttribute( "SessionKey" );
			}
			catch (e) {
				sessionKey = "";
			}
			try {
				tmpStartContext = dom.getAttribute("StartContext");
			}
			catch (e) {
				tmpStartContext = "";
			}			
		}
		if ( errCode != null ) {
			globals.isRunning = false;
			if (!g_bAutoRefreshing) {
				showServerError(errCode);
			}
			return; 
		}
		else{
			activityList = result.xmldom.getElementsByTagName( "Activity" );
			if ( activityList.length > 0 ){
				for ( var i=0; i< activityList.length; i++ ){
					dom = activityList.item( i );
					try {
						ID = dom.getAttribute("ID");
					} 
					catch (e) {
						ID = "";
					}
					try {
						createTime = dom.getAttribute("CreateTime");
					}
					catch (e) {
						createTime = "";
					}
				}
			}
			
			if ((ID != "" || ID != null) && (createTime != "" || createTime != null)) {

				var newsfeedHtml  = $("divNewsfeed").innerHTML;
				if($("divNewsfeed")== null || newsfeedHtml == null || newsfeedHtml == "")
				{
					initNewsfeed();
					getNewsFeed();
				}else{
					stopRefreshAnimation();
					retweetHtml( g_retweetID);
				}
				removePopUp();
			}

		}
	}
	else {
		globals.isRunning = false;
		if (!g_bAutoRefreshing) {
			showServiceNA();
		}
		return;
	}
	
}

function addComment(sp, id, type, acID) {
	goCancel();
	
	var comment = $('updateText').value;
	comment = replaceAll(comment,'&','&amp;');
	comment = replaceAll(comment,'<','&lt;');
	comment = replaceAll(comment,'>','&gt;');
	
    globals.isRunning = true;
    globals.needRetry = false;
	globals.runningMethod = function() {addComment(sp, id, type, acID)};
	var uri = "/" + sp + "/comment";
	var cryptKey = getSHA1(uri + ".post");
		 
    var body =  "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>";
        body += "<Request Method=\"post\" SessionKey=\"" + globals.SessionKey + "\" CryptKey=\"" + cryptKey + "\">";        
        body += "<Target ID=\"" + id + "\" AuthorID=\"" + acID + "\" Type=\"" + type + "\" />";
  		body += "<Content>" + comment + "</Content>";
  	    body += "</Request>";
  	
    var rURL = globals.normalAddress;
    rURL += uri;

	getXMLHTTPRequestPost(rURL, callAddComment, body, 'OFF');
}


function callAddComment(result) {
	var dom=null;
	removePopUp();
	
	if ( result.status == 'ok' )
	{
		var itemlist = result.xmldom.getElementsByTagName( "Response" );
		if ( itemlist.length > 0 )
		{
			var sp = "";
			for ( var i=0;  i< itemlist.length && i<10; i++ )
			{
				dom = itemlist.item( i );   
				var ErrCode = dom.getAttribute( "ErrCode" );
				var ErrSubCode = dom.getAttribute( "ErrSubCode" );
				var Session_Key = dom.getAttribute( "SessionKey" );
			}
		}
		
		if ( ErrCode != null )
		{
			if (ErrCode == '3630') {
				if (ErrSubCode == '36301' || ErrSubCode == '36302') {
					showPermissionDeny();
				} else {
					showServerError(ErrCode);
				}
			} else {
				if(ErrCode == '9104' && ErrSubCode == '91041'){
					createPopUp(getString('IDS_WGT_POP_CAPCHA_NOT_SUPPORTED'));
					setTimeout(tapCancelBtn, 3000);
				}
				else{
					showServerError(ErrCode);
				}
			}
		}
		else
		{
			hideStatusUpdate();
			if($("commentShowMore").style.display == "block")
			     $("commentShowMore").style.display = "none";

			var newsfeedHtml  = $("divNewsfeed").innerHTML;
			if($("divNewsfeed")== null || newsfeedHtml== null || newsfeedHtml == "" || g_commentSP == "orkut")
			{
				g_commentID="";
				g_commentListCount=0;
				g_commentCount=0;
				g_commentListHtml="";
				initNewsfeed();
				getNewsFeed();
			} else {
		   		addCommentHtml(g_commentSP,g_commentID,g_commentType,g_commentActorID,g_commentName,g_commentSubID);
				g_commentID="";
				g_commentListCount=0;
				g_commentCount=0;
				g_commentListHtml="";
			}
	    }
	}
	else
	{
		showServiceNA();
	}
}


function reply(id) {
	goCancel();
	
	var comment = $('updateText').value;
	comment = replaceAll(comment,'&','&amp;');
	comment = replaceAll(comment,'<','&lt;');
	comment = replaceAll(comment,'>','&gt;');
	comment = "@" + id + " " + comment;
		
    globals.isRunning = true;
    globals.needRetry = false;
	globals.runningMethod =  function() {reply(id)};
	
	var uri = "/twitter/people/profile";
	
	var cryptKey = getSHA1("/twitter/people/profile.set");
		 
    var body =  "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>";
        body += "<Request Method=\"set\" SessionKey=\"" + globals.SessionKey + "\" CryptKey=\"" + cryptKey + "\">";
        body += "<People ID=\"owner\" />";
        body += "<Status>" + comment + "</Status>";
  	    body += "</Request>";
  	
    var rURL = globals.normalAddress;
    rURL += "/twitter/people/profile";
    
	getXMLHTTPRequestPost(rURL, callReply, body, 'OFF');
}


function callReply(result) {
	var dom=null;
	removePopUp();
	
	if ( result.status == 'ok' )
	{
		var itemlist = result.xmldom.getElementsByTagName( "Response" );
		if ( itemlist.length > 0 )
		{
			var sp = "";
			for ( var i=0;  i< itemlist.length && i<10; i++ )
			{
				dom = itemlist.item( i );   
				var ErrCode = dom.getAttribute( "ErrCode" ); 		
				var Session_Key = dom.getAttribute( "SessionKey" );
			}
		}
		
		if ( ErrCode != null )
		{
			showServerError(ErrCode);
		}
		else
		{
			hideStatusUpdate();
			initNewsfeed();
			getNewsFeed();
	    }
	}
	else
	{
		showServiceNA();
	}
}


function getHost()
{
	try {
		var host = widget.preferenceForKey("host");
	} catch ( e ) {}
	
	if (host != null && host.trim().length > 0) {
		globals.secureAddress = host;
		return;
	}
	
	getModelInfo();
	if (MODEL_CODE == null) {
		return;
	}
	
	var CUSTOMER_CODE = getCSC();
		
	globals.isRunning = true;
	globals.needRetry = true;
	globals.runningMethod = getHost;

	var rURL = "http://snsgw.samsungmobile.com/multisp/snsgateway/host";

	var body = "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>";
		body +=	"<Request Method=\"get\" Timeout=\"5000\" >";
		body +=	"<DeviceInfo ModelCode=\"" + MODEL_CODE + "\" CustomerCode=\"" + CUSTOMER_CODE +"\" Version=\"" + MODEL_VERSION + "\" MCC=\"" + g_Mcc + "\"/>";
		body +=	"</Request>";

	getXMLHTTPRequestPost( rURL, callHost, body, 'OFF' );	
}


function callHost(result)
{
	globals.isRunning = false;
	var dom = null;

	if (result.status == 'ok')
	{
		var data = result.xmldom.getElementsByTagName("Response");
		if (data.length > 0)
		{
			for ( var i = 0; i < data.length; i++ ) 
			{
				dom = data.item( i );
				try {
					var errCode = dom.getAttribute( "ErrCode" );
				}
				catch ( e ) { errCode = ""; }
		
				if ( errCode == null ) {
					try {
						var serverUrl = dom.getElementsByTagName( "Server" )[0].getAttribute( "Addr" );
						globals.secureAddress = "https://" + serverUrl;
						widget.setPreferenceForKey( globals.secureAddress, "host" );
						
					} catch ( e ) {}
				}
			}
		}
	}
}


function getSHA1(uri) {
    var cryptValue = uri + "*" + globals.PersistKey
			+ "#" + globals.SessionKey + ":" + globals.credentialKey;
    return hex_sha1(cryptValue);
}
DCB:   o     
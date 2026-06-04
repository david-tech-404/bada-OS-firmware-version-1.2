
  



function loadUserJS()
{
	loadJavascript("js/callback.js", function() { initWidget(); loadSHA1JS(); } ) ;
}

function loadSHA1JS(){
    loadJavascript("js/sha1.js", loadEventJS);
}

function loadEventJS()
{
	loadJavascript("js/event.js", function() { checkSession(); loadUpgradeJS(); } ) ;
}

function loadUpgradeJS()
{
	loadJavascript("js/upgrade.js", loadSettingsJS ) ;
}
function loadSettingsJS()
{
	loadJavascript("js/settings.js", function() {} ) ;
}

function loadJavascript(url, callback) 
{
	var head = document.getElementsByTagName('head')[0];
	var script = document.createElement('script');
	
	script.type = 'text/javascript';
	script.charset = "utf-8";

	var loaded = false;

	script.onreadystatechange = function() 
	{
		if(this.readyState == 'loaded' || this.readyState == 'complete')
		{
			if(loaded)
			{
				return;
			} 

			loaded = true;
			callback();
		}
	}
	script.onload = function() 
	{
		callback();
	}
	script.src = url;	
	head.appendChild(script);
}

function initWidget()
{
	initLocalString() ; 
	
	init() ;
	
	if(getSimInfo()) {
	    logincheck();
	}
	else {
		$("divMain").style.display = "block";
		$("settingDis").style.display = "block";
		$("refresh_dis").style.display = "block";		
		$("divRegister").style.display = "block";
		$("divNewsfeed").style.display = "none";
		$("showMore").style.display = "none";
		$("loading").style.display = "none";
		g_bNoSimCard = true;
		showNetworkAccessError();
	}
}

function logincheck()
{   				
	var tmpInt = REQUEST_MAX_COUNT;
	g_aID = new Array(tmpInt);
	g_aSP = new Array(tmpInt);
	g_aCommentType = new Array(tmpInt);
	g_aCommentTargetID = new Array(tmpInt);
	g_aCommentable = new Array(tmpInt);
	g_aForwardable = new Array(tmpInt);
	g_aActTime = new Array(tmpInt);
	g_aIconURL = new Array(tmpInt);
	g_aCommentsCount = new Array(tmpInt);
	g_aContent = new Array(tmpInt);
	g_aActorID = new Array(tmpInt);
	g_aActorType = new Array(tmpInt);
	g_aDisplayName = new Array(tmpInt);
	g_aProfilePhotoURL = new Array(tmpInt);
	g_aAttachAlbumID = new Array(tmpInt);
	g_aAttachAlbumName  = new Array(tmpInt);
	g_aThumbnailURL = new Array(tmpInt);
	g_aPropertyName1 = new Array(tmpInt);
	g_aPropertyText1 = new Array(tmpInt);
	g_aPropertyName2 = new Array(tmpInt);
	g_aPropertyText2 = new Array(tmpInt);
	g_aAttachType = new Array(tmpInt);
	g_aAttachName = new Array(tmpInt);
	g_aCaption = new Array(tmpInt);
	g_aDescription = new Array(tmpInt);
	g_aNoteID = new Array(tmpInt);
	g_aMediaType = new Array(tmpInt);
	g_aMediaHref = new Array(tmpInt);
	g_aMediaSrc = new Array(tmpInt);
	g_aApplicationName = new Array(tmpInt);
	
	globals.SessionKey="";
	globals.MSID="";
	globals.TWID="";
	try
	{
		globals.PersistKey = widget.SNS.readSNSKey();
	}
	catch ( e ) { }
	

    loadNewsFeed();
    return true;
}

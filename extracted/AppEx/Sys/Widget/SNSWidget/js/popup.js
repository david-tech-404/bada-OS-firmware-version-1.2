


 
function cPopUp(text, buttonText1, buttonFunc1, buttonText2, buttonFunc2)
{
	this.text = text;
	this.buttonText1 = buttonText1;
	this.buttonFunc1 = buttonFunc1;
	this.buttonText2 = buttonText2;
	this.buttonFunc2 = buttonFunc2;
	this.hasPortraitPopUpMade = false;	
	this.hasLandscapePopUpMade = false;	
}


cPopUp.prototype.drawPopUp = function()
{
	if (this.buttonText1 == null)	
	{
		$("popupMsg").innerHTML = this.text;
	}
	else if (this.buttonText2 == null)	
	{
		$("popupMsg").innerHTML = this.text;
		$("1btn").onclick = this.buttonFunc1;
		$("1btn").innerHTML = this.buttonText1;
	}
	else	
	{
		$("popupMsg").innerHTML = this.text;

		$("2btn1").onclick = this.buttonFunc1;
		$("2btn1").innerHTML = this.buttonText1;
		$("2btn2").onclick = this.buttonFunc2;
		$("2btn2").innerHTML = this.buttonText2;
	}
	
	if (g_currentDirection == g_PORTRAIT)
	{
		this.hasPortraitPopUpMade = true;
	}
	else if (g_currentDirection == g_LANDSCAPE)
	{
		this.hasLandscapePopUpMade = true;
	}
}


cPopUp.prototype.showPopUp = function()
{
	var popup = $("commonPopup");
	popup.style.display = "block";
	if (this.buttonText1 == null)
	{
		$("1btn").style.display = "none";
		$("2btn").style.display = "none";
	}
	else if (this.buttonText2 == null)
	{
		$("1btn").style.display = "block";
		$("2btn").style.display = "none";
	}
	else
	{
		$("1btn").style.display = "none";
		$("2btn").style.display = "block";
	}

	if ( $("divUpdate").style.display == "block" )
	{
		$("Dim_S").style.display = "block";
		popup.style.left = "11px";
		popup.style.top = "80px";
		$("updateText").blur();
	} else if ( $("divComment").style.display == "block" ) {
		$("Dim_C").style.display = "block";
		popup.style.left = "11px";
		popup.style.top = "200px";
	} else {
		$("Dim_V").style.display = "block";
		popup.style.left = "2px";
		popup.style.top = "180px";
	}
}


function createPopUp(text, buttonText1, buttonFunc1, buttonText2, buttonFunc2)
{
	if (g_popUpObj != null ) {
		removePopUp();
	}

	g_popUpObj = new cPopUp(text, buttonText1, buttonFunc1, buttonText2, buttonFunc2);
	g_popUpObj.drawPopUp();
	g_popUpObj.showPopUp();
}


function redrawPopUp()
{
	if(g_popUpObj != null)
	{
		if(g_currentDirection == g_PORTRAIT)
		{
			if(g_popUpObj.hasPortraitPopUpMade)
				g_popUpObj.showPopUp();
			else
			{
				g_popUpObj.showPopUp();
				g_popUpObj.drawPopUp();
			}
		}
		else if(g_currentDirection == g_LANDSCAPE)
		{
			if(g_popUpObj.hasLandscapePopUpMade)
				g_popUpObj.showPopUp();
			else
			{
				g_popUpObj.showPopUp();
				g_popUpObj.drawPopUp();
			}
		}
	}
}


function removePopUp()
{
	$("commonPopup").style.display = "none";
	$("1btn").style.display = "none";
	$("2btn").style.display = "none";
	$("Dim_V").style.display = "none";
	$("Dim_S").style.display = "none";
	$("Dim_C").style.display = "none";

	
	if(g_popUpObj != null)
	{
		delete g_popUpObj;
		g_popUpObj = null;
	}
}


function showNetworkAccessError( func )
{
	if ($("settingPopup").style.display == "block") {
		stopLoadingAnimation();
		stopCommentLoadingAnimation();
		stopRefreshAnimation();
		return;
	}
	
	if ( g_bNoSimCard ) {
		createPopUp(getString('IDS_COM_POP_INSERT_SIM'), getString('IDS_ST_BODY_OK'), removePopUp);
	} else {
		createPopUp(getString('IDS_WGT_POP_CHECK_NETWORK_ACCESS'));
		setTimeout(removePopUp, 3000);
		stopRefreshing();
	}
}


function showNetworkConnectionError( func )
{
	createPopUp(getString('IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU'));
		setTimeout(tapCancelBtn, 3000);
	
}
function showMoveToFacebookWAP(value)
{
	createPopUp(getString('IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q'), getString('IDS_ST_BODY_OK'), function(){
		onBtnFacebookWapLink(value);
		removePopUp();
	}, getString('IDS_COM_POP_CANCEL'), removePopUp);	
}
function showMoveToMyspaceWAP(dest, acID, noteID, alID)
{
	if (dest == "profilePhoto") {
		createPopUp(getString('IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q'), getString('IDS_ST_BODY_OK'), function(){
			onBtnMyspaceProfileHome(acID);
			removePopUp();
		}, getString('IDS_COM_POP_CANCEL'), removePopUp);
	}
	else if (dest == "note") {
		createPopUp(getString('IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q'), getString('IDS_ST_BODY_OK'), function(){
			onBtnMyspaceNote(acID, noteID);
			removePopUp();
		}, getString('IDS_COM_POP_CANCEL'), removePopUp);
	}
	else if (dest == "viewMore") {
		createPopUp(getString('IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q'), getString('IDS_ST_BODY_OK'), function(){
			onBtnMyspaceViewMore();
			removePopUp();
		}, getString('IDS_COM_POP_CANCEL'), removePopUp);
	}
	else if (dest == "photoAlbum") {
		createPopUp(getString('IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q'), getString('IDS_ST_BODY_OK'), function(){
			onClickMyspacePhoto(acID, alID);
			removePopUp();
		}, getString('IDS_COM_POP_CANCEL'), removePopUp);
	}
}

function showMoveToTwitterWAP(value)
{
	createPopUp(getString('IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q'), getString('IDS_ST_BODY_OK'), function(){
		onBtnTwitterWapLink(value);
		removePopUp();
	}, getString('IDS_COM_POP_CANCEL'), removePopUp);
}

function showRetweetPopup(id){
	createPopUp(getString('IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q'), getString('IDS_PB_POP_YES'), function() {onBtnRetweet(id);}, getString('IDS_COM_POP_NO'), removePopUp);	
}


function showServiceNA( func )
{
	createPopUp(getString('IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW'));
		setTimeout(tapCancelBtn, 3000);
	
}


function showPermissionDeny()
{
	createPopUp(getString('IDS_WGT_POP_PERMISSION_DENIED'));
	setTimeout(tapCancelBtn, 3000);
}


function showCallLimitExceed()
{
	createPopUp(getString('IDS_WGT_POP_CALL_LIMIT_EXCEEDED'));
	setTimeout(tapCancelBtn, 3000);
}


function showContentsTooLong()
{
	createPopUp(getString('IDS_WGT_POP_CONTENTS_TOO_LONG'));
	setTimeout(tapCancelBtn, 3000);
}


function showUnverifiedAccount()
{
	createPopUp(getString('IDS_WGT_POP_UNVERIFIED_ACCOUNT'));
	setTimeout(tapCancelBtn, 3000);
}


function showServerError(errCode)
{
	switch (errCode)
	{
		case '9101' :
		case '9104' :
			showPermissionDeny();
			break;
		case '9102' :
			showCallLimitExceed();
			break;
		case '9103' :
			showUnverifiedAccount();
			break;
		default : 
			showServiceNA();
			break;
	}
}

function showRefreshAnimation( bShow )
{
	if ( bShow )
	{
		startRefreshAnimation();
		g_bAnimatingRefresh = true ;
	}
	else
	{	
		stopRefreshAnimation();
		g_bAnimatingRefresh = false ;
	    g_bAutoRefreshing = false;
		
	}
}

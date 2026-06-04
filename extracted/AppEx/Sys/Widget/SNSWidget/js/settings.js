

var isShownFacebookTemp = false;
var isShownMyspaceTemp = false;
var isShownTwitterTemp = false;

function drawDimming()
{
	$("Dim_V").style.display = "block";	
}

function removeDimming()
{
	$("Dim_V").style.display = "none";	
}

function drawSettingPopup()
{
	drawDimming();
		$("settingPopup").style.left = "2px";
		$("settingPopup").style.top = "117px";
		$("settingPopup").style.display = "block";
}

function returnToMainWindow()
{
	$("divRefreshPopup").style.display = "none";
	$("divDisplaySetting").style.display = "none";
	$("settingPopup").style.display = "none";	

	removeDimming();
	$("divMain").style.display = "Block";
}

function drawAutoRefresh()
{
	for (var i = 0; i < 5; i++) {
		$("rdoBtnAutoRefresh_" + i).innerHTML = '<img src="images/popup/winset_button_off.png" />';
	}
	$("rdoBtnAutoRefresh_" + g_refreshSetting).innerHTML = '<img src="images/popup/winset_button_on.png" />';
	$("divRefreshPopup").style.display = "block";
}

function settingsMenuSelect(index)
{
	$("settingPopup").style.display = "none";
	switch (index)
	{
		case 1: 
			drawAutoRefresh();
			break;
		case 2: 
			initDisplaySetting(); 
			drawDisplaySetting();
			break;
		case 3:
			drawUpdateNewVersionPopup(); 
			break;
		default :
			break;
	}
}


function initDisplaySetting()
{

	loadDisplaySettingFromFile();
	isShownFacebookTemp = g_isShownFacebook;
	isShownMyspaceTemp = g_isShownMyspace;
	isShownTwitterTemp = g_isShownTwitter;
}

function drawDisplaySetting()
{
	var titleText = "<h3>"+getString("IDS_WGT_HEADER_SERVICE_ON_OFF")+"</h3>";
	var disFacebook = isShownFacebookTemp? '<img src="images/popup/winset_check_select.png" />' : '<img src="images/popup/winset_check_unselect.png" />' ;
	var disMySpace  = isShownMyspaceTemp?  '<img src="images/popup/winset_check_select.png" />' : '<img src="images/popup/winset_check_unselect.png" />' ;
	var disTwitter  = isShownTwitterTemp?  '<img src="images/popup/winset_check_select.png" />' : '<img src="images/popup/winset_check_unselect.png" />' ;
	var liFacebook =  '<li onclick="selectCheckBoxForDisplaySetting(0);"><div class="msg">'+getString('IDS_PB_BODY_FACEBOOK')+'</div><div class="check" >'+disFacebook+'</div></li>' ;
	var liMySpace =   '<li onclick="selectCheckBoxForDisplaySetting(1);"><div class="msg">'+getString('IDS_PB_BODY_MYSPACE')+'</div><div class="check" >'+disMySpace+'</div></li>' ;
	var liTwitter =   '<li onclick="selectCheckBoxForDisplaySetting(2);"><div class="msg">'+getString('IDS_PB_BODY_TWITTER')+'</div><div class="check" >'+disTwitter+'</div></li>' ;
	var bottom = '<div class="pop_btn"><div class="btn_01" onclick="onBtnSaveDispalySetting();">'+getString('IDS_ST_BODY_OK')+'</div><div class="btn_02" onclick="onBtnSettingsCancle();">'+getString('IDS_COM_POP_CANCEL')+'</div></div>';

	$("divDisplaySettingBody").innerHTML = titleText + "<ul>" + liFacebook + liMySpace + liTwitter + "</ul>" +bottom ;

	$("divDisplaySetting").style.left = "2px";
	$("divDisplaySetting").style.top = "117px";	
	drawDimming();
	$("divDisplaySetting").style.display = "block";	
}

function selectCheckBoxForDisplaySetting(index)
{
	if (!checkLoginStatus(index))
	{
		$("divDisplaySetting").style.display = "none";	
		createPopUp(getString('IDS_WGT_POP_SIGN_IN_FIRST'), getString('IDS_ST_BODY_OK'), function() {
			onClickToMyAccount();
			removePopUp();
		}, getString('IDS_COM_POP_CANCEL'), returnToDispSetting);
	}
	else
	{
		toggleDispSettingCheckBox(index);
	
		if (checkIsDisabledAllSP())
		{
			$("divDisplaySetting").style.display = "none";	
		
			displaySettingErrorPopup();
			toggleDispSettingCheckBox(index);
		}
		else
			drawDisplaySetting();
	}
}

function checkLoginStatus(index)
{
	var loginStatus = false;
	switch(index)
	{
		case 0:
			loginStatus = g_isLoginFacebook ?  true :  false ;	
			break;
		case 1:
			loginStatus = g_isLoginMyspace ?  true :  false ;
			break;
		case 2:
			loginStatus = g_isLoginTwitter ?  true :  false ;
			break;
		default:
			loginStatus = false;
			break;
	}
	return loginStatus;
}

function displaySettingErrorPopup()
{
	createPopUp(getString('IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE'), getString('IDS_ST_BODY_OK'), returnToDispSetting);
}

function returnToDispSetting()
{
	removePopUp(); 
	drawDisplaySetting();
}

function toggleDispSettingCheckBox(index)
{
	switch (index)
	{
		case 0 :
			isShownFacebookTemp = !isShownFacebookTemp;
			break;
		case 1 :
			isShownMyspaceTemp = !isShownMyspaceTemp;
			break;
		case 2 :
			isShownTwitterTemp = !isShownTwitterTemp;
			break;
		default :
			break;
	}
}

function checkIsDisabledAllSP()
{
	return (isShownFacebookTemp | isShownMyspaceTemp | isShownTwitterTemp) ? false : true;
}

function saveDisplaySetting()
{
	var status = 0;
	g_isShownFacebook = isShownFacebookTemp;
	g_isShownMyspace = isShownMyspaceTemp;
	g_isShownTwitter = isShownTwitterTemp;
	if (g_isLoginFacebook && !g_isShownFacebook) status+=1;
	if (g_isLoginMyspace && !g_isShownMyspace) status+=2;
	if (g_isLoginTwitter && !g_isShownTwitter) status+=4;

	status = status + "";
	try
	{
		widget.setPreferenceForKey( status, "displayStatus" ) ; 
	}
	catch ( e ) 
	{ 	

	}
	initNewsfeed();
	getNewsFeed();
}

function selectAutoRefresh(index)
{
	for (var i = 0; i < 5; i++) {
		$("rdoBtnAutoRefresh_" + i).innerHTML = '<img src="images/popup/winset_button_off.png" />' ;
	}
	$("rdoBtnAutoRefresh_" + index).innerHTML = '<img src="images/popup/winset_button_on.png" />' ;

	g_refreshSettingSelect = index;
}

function saveAutoRefresh()
{
	try
	{
		widget.setPreferenceForKey( g_refreshSettingSelect, "refreshInterval" ) ;
	}
	catch ( e ) {}
	g_refreshSetting = g_refreshSettingSelect ;
	setUpdateTime();

	returnToMainWindow();
}

function drawUpdateNewVersionPopup()
{
	createPopUp( getString('IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q'), getString('IDS_ST_BODY_OK'), openURLForUpdate, getString('IDS_MSGF_SK_LATER'), removeUpdateNewVersionPopup);
}

function drawUpdateNewVersionPopupFromIdle()
{
	createPopUp( getString('IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q'), getString('IDS_ST_BODY_OK'), openURLForUpdate, getString('IDS_MSGF_SK_LATER'), removePopUp);
}

function activateUpdateMenu()
{
	$("settingNew").style.display = "Block" ;
   	$("lblUpdate").style.color = "#FFFFFF";
	$("lblUpdate").onclick = function() {onBtnSettingMenu(3);}	
}

function deActivateUpdateMenu()
{
   	$("lblUpdate").style.color = "#666666";
	$("lblUpdate").onclick = "";
}
	
function openURLForUpdate()
{
	UPGRADE.openDownloadPage();
	removePopUp();
	returnToMainWindow();
}

function removeUpdateNewVersionPopup()
{
	removePopUp();
	drawSettingPopup();
}

UPGRADE = {} ;
UPGRADE.lastCheckedVer;
UPGRADE.downloadURL;
UPGRADE.pageURL;
UPGRADE.showPopup = false;

UPGRADE.checkURI = "http://snswidget.samsungmobile.com/openapi/mwidget/content/wgt_ver_chk/LTUzLTQyLTg2LTEwNzU3LTU2MTA0Ni0xMTAtODgtNTc1MC01NjkxMDky/guest/";

UPGRADE.init = function()
{
	try
	{
		UPGRADE.lastCheckedVer = widget.preferenceForKey( "lastCheckedVer" ) ;
		UPGRADE.downloadURL = widget.preferenceForKey( "downloadURL" ); 
		UPGRADE.pageURL = widget.preferenceForKey( "pageURL" ); 
	}
	catch ( e )	{
	    UPGRADE.lastCheckedVer = g_thisVer;
	    UPGRADE.pageURL = "http://widget.samsungmobile.com/wap/down.jsp?id=" + g_thisSID;
	}
	if(UPGRADE.lastCheckedVer==null) 
	{
	    UPGRADE.lastCheckedVer = g_thisVer;
	    UPGRADE.pageURL = "http://widget.samsungmobile.com/wap/down.jsp?id=" + g_thisSID;
	}
	if( UPGRADE.lastCheckedVer <= g_thisVer)
	{
	    UPGRADE.showPopup = true;
	    UPGRADE.checkVer();
	    deActivateUpdateMenu();
	}
	else
	{ 
	    UPGRADE.showIsUpgraded();
	}
}

UPGRADE.showIsUpgraded = function()
{

    activateUpdateMenu();
}

UPGRADE.showUpgradedPopup = function()
{
    
    drawUpdateNewVersionPopupFromIdle();
}

UPGRADE.checkVer = function()
{
	if( globals.isRunning ) {  return; }
	
	globals.isRunning = true;
	globals.runningMethod = UPGRADE.checkVer;       
	var rURL = UPGRADE.checkURI + g_thisID + "/" + g_thisVer;  
	getXMLHTTPRequestGet( rURL, UPGRADE.callCheckVer, '', 'OFF' );		
}

UPGRADE.callCheckVer = function(result)
{  
	var fb_find = false;
	var pageURL = "";
    var downloadURL  = "";
	var itemCount = 0;
	var dom=null;
	
	if ( result.status == 'ok' ) 
	{
		var upgradelist = result.xmldom.getElementsByTagName( "item" );
		
		if ( upgradelist.length > 0 )
		{		
		    dom = upgradelist.item(0);  	
		     
		    itemCount = dom.getAttribute( "itemCount" ); 
		     
		    if(itemCount > 0)
		    {
                UPGRADE.lastCheckedVer =  dom.getElementsByTagName( "version" ).item(0).firstChild.nodeValue;	
                downloadURL =   dom.getElementsByTagName( "downloadUrl" ).item(0).firstChild.nodeValue;	
                pageURL =   dom.getElementsByTagName( "linkUrl" ).item(0).firstChild.nodeValue;								

                UPGRADE.downloadURL = replaceAll(downloadURL, '&amp;', '&');
                UPGRADE.pageURL = replaceAll(pageURL, '&amp;', '&');
	         
                try
                {
                    widget.setPreferenceForKey( UPGRADE.lastCheckedVer, "lastCheckedVer" ) ;
                    widget.setPreferenceForKey( UPGRADE.downloadURL, "downloadURL" ) ;
                    widget.setPreferenceForKey( UPGRADE.pageURL, "pageURL" ) ;
                }
                catch ( e )	{ }   

                if( UPGRADE.showPopup && UPGRADE.lastCheckedVer > g_thisVer) {
                    UPGRADE.showIsUpgraded();
                    UPGRADE.showUpgradedPopup();	
                }
            }
        }
    }	
	globals.isRunning = false;
	if( UPGRADE.showPopup) {
	    g_firstPageInit = false;
		UPGRADE.showPopup = false;
	}
	UPGRADE.showPopup = false;
}

UPGRADE.openDownloadPage = function()
{
	try
	{
		if ( widget.openURL )
		{
			widget.openURL( UPGRADE.downloadURL ) ;
		}
	}
	catch ( e )
	{
		window.open( UPGRADE.downloadURL ) ;
	}
}

UPGRADE.openWidgetPage = function()
{
    try
    {
        if ( widget.openURL )
        {
            widget.openURL( UPGRADE.pageURL ) ;
        }
    }
    catch ( e )
    {
        window.open( UPGRADE.pageURL ) ;
    }
}


/*
 * Widget configuration settings.
 */
var WidgetConfig = new Object();


//Widght Id(위젯 Version 을 비교하기 위한 Widget Key)
WidgetConfig.WidgetID = 'SOALMEULMUHYBRIDSTOCK001';


//Widget Version Information
WidgetConfig.Version = '0.32';


//Widget Version Check API
WidgetConfig.VersionChkAPI = "http://widget.samsungmobile.com/openapi/mwidget/content/wgt_notify";


//APIs(사용중인 API URL List)
WidgetConfig.APIs = {
    
    home : "http://m.yahoo.com/samsungwi/finance",
    delayedquotes : "http://m.yahoo.com/samsungwi/finance/delayedquotes",
	g_url : "http://samsung-finance.api.mobile.yahoo.com/dgw?apptype=finance&imei="
};


//API 호출시 전달될 파라미터
WidgetConfig.Parameters = {
    devtype : "SAMSUNG GT-S8500",
    osversion : "SHP",
    app : "SamsungFinanceWidget",
    appver : WidgetConfig.Version, 
    api : "finance",
    apiver : "1.0.1",
    acknotification : "0000"
};


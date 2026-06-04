/*
 * Widget configuration settings.
 */
var WidgetConfig = new Object();

//Widget Version Information
WidgetConfig.Version = '0.43';

//Widget ID
WidgetConfig.WidgetID = 'SOALMEULMUAPPDAILYBRI002';

//Widget Version Check API
WidgetConfig.VersionChkAPI = "http://widget.samsungmobile.com/openapi/mwidget/content/wgt_notify";

var APIs = {
	citySearch: "http://samsu.accu-weather.com/widget/samsu/city-find.asp?location=",
	loadWeather: "http://samsu.accu-weather.com/widget/samsu/weather-data.asp?location=",
	accuSitego1: "http://www.accuweather.com/m/current.aspx?p=samsu&loc=",
	accuSitego2: "http://www.accuweather.com/?p=samsung",
	forecast1: "http://www.accuweather.com/m/forecast.aspx?p=samsu&loc=",
	forecast2: "http://www.accuweather.com/m/forecast2.aspx?p=samsu&loc=",
	more: "http://www.accuweather.com/m/current.aspx?p=samand&loc=",
	hourly: "http://www.accuweather.com/m/hourly.aspx?p=samand&loc=",
	radar: "http://www.accuweather.com/m/radar.aspx?p=samand&loc=",
	forecast: "http//www.accuweather.com/m/forecast.aspx?p=samand&loc=",
    home : "http://m.yahoo.com/samsungwi/finance",
    delayedquotes : "http://m.yahoo.com/samsungwi/finance/delayedquotes",
	g_url : "http://samsung-finance.api.mobile.yahoo.com/dgw?apptype=finance&imei=",
	ap_home : "http://m.apnews.mobi",
	ap_url : "http://samsungrss.vrvm.com/capi/ap/hierarchy?pageName=samsung_client"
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
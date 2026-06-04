/**
 * Widget Infomation
 */
var WidgetConfig = new Object();

WidgetConfig.WidgetID = 'SOALMENLENGOOGLEPOINT001'; //Widght ID


WidgetConfig.Version = '0.12'; //Widget Version Information

WidgetConfig.VersionChkAPI = 'http://widget.samsungmobile.com/openapi/mwidget/content/wgt_notify'; //Widget Version Check API

//APIs(사용중인 API URL List)
WidgetConfig.APIs = {
	
	default_search : ["http://www.google.com/m/search?&client=ms-samsung-bada-ss&channel=wgt&q="],
	H3G_UK_Search : ["http://www.google.co.uk/m?hl=en&gl=uk&safe=high&client=ms-hms-h3g-uk&channel=wg&q="],
	H3G_IE_Search : ["http://www.google.ie/m?btnG=Search&site=search&hl=en&gl=ie&ie=utf8&safe=high&client=ms-h3g-ie&q="],
	H3G_AU_Search : ["http://mobile.drei.at/redirect/bm_google?q="],	
	vodafone_UK_Search : ["http://www.google.co.uk/m/search?client=ms-hms-sbi-vf-gb&channel=ahs&q="],
    vodafone_IT_Search : ["http://www.google.it/m/search?client=ms-hms-sbi-vf-it&channel=ahs&q="],
	vodafone_ES_Search : ["http://www.google.es/m/search?client=ms-hms-sbi-vf-es&channel=ahs&q="],
	vodafone_DE_Search : ["http://www.google.de/m/search?client=ms-hms-sbi-vf-de&channel=ahs&q="],
	vodafone_GR_Search : ["http://www.google.gr/m/search?client=ms-hms-sbi-vf-gr&channel=ahs&q="],
	vodafone_PT_Search : ["http://www.google.pt/m/search?client=ms-hms-sbi-vf-pt&channel=ahs&q="],
	vodafone_IE_Search : ["http://www.google.ie/m/search?client=ms-hms-sbi-vf-ie&channel=ahs&q="],
	vodafone_NL_Search : ["http://www.google.nl/m/search?client=ms-hms-sbi-vf-nl&channel=ahs&q="],
	
	default_mail : ["https://mail.google.com/mail/x/-ms-samsung-bada/"],
	H3G_UK_mail : ["http://mail.google.com/mail/x/?dc=ms-h3g-uk"],
	H3G_IE_mail : ["http://www.gmail.com/app?hl=en&bc=ms-h3g-ie"],
	
	map : ["http://maps.google.com/maps/m"]
	
};

WidgetConfig.deviceCode = "S8500";//기종마다 코드가 달라짐 ex)S8500ACJD1 이면 S8500
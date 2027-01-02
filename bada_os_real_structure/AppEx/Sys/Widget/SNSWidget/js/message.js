
var lang = "en";

function initLocalString()
{
	try
	{
		switch (widget.sysInfo.getLanguage())
		{
			case 'ko' : { lang = "ko" ; } break ;  
			case 'cs' : { lang = "cs" ; } break ;  
			case 'da' : { lang = "da" ; } break ;  
			case 'nl' : { lang = "nl" ; } break ;  
			case 'fi' : { lang = "fi" ; } break ;  
			case 'fr' : { lang = "fr" ; } break ;  
			case 'de' : { lang = "de" ; } break ;  
			case 'el' : { lang = "el" ; } break ;  
			case 'hu' : { lang = "hu" ; } break ;  
			case 'it' : { lang = "it" ; } break ;  
			case 'no' : { lang = "no" ; } break ;  
			case 'pl' : { lang = "pl" ; } break ;  
			case 'pt' : { lang = "pt" ; } break ;  
			case 'sk' : { lang = "sk" ; } break ;  
			case 'es' : { lang = "es" ; } break ;  
			case 'sv' : { lang = "sv" ; } break ;  
			case 'tr' : { lang = "tr" ; } break ;  
			case 'ga' : { lang = "ga" ; } break ;  
			
			default : { lang = "en" ; } break ;
		}
	}
	catch ( e )
	{
		lang = "en" ;
	}
}

function getString(IDS)
{
	var msg="";
	try
	{
		switch (lang)
		{
			case 'ko' : { msg = getString_KO(IDS) ; } break ;  
			case 'en' : { msg = getString_EN(IDS) ; } break ;  
			case 'cs' : { msg = getString_CS(IDS) ; } break ;  
			case 'da' : { msg = getString_DA(IDS) ; } break ;  
			case 'nl' : { msg = getString_NL(IDS) ; } break ;  
			case 'fi' : { msg = getString_FI(IDS) ; } break ;  
			case 'fr' : { msg = getString_FR(IDS) ; } break ;  
			case 'de' : { msg = getString_DE(IDS) ; } break ;  
			case 'el' : { msg = getString_EL(IDS) ; } break ;  
			case 'hu' : { msg = getString_HU(IDS) ; } break ;  
			case 'it' : { msg = getString_IT(IDS) ; } break ;  
			case 'no' : { msg = getString_NO(IDS) ; } break ;  
			case 'pl' : { msg = getString_PL(IDS) ; } break ;  
			case 'pt' : { msg = getString_PT(IDS) ; } break ;  
			case 'sk' : { msg = getString_SK(IDS) ; } break ;  
			case 'es' : { msg = getString_ES(IDS) ; } break ;  
			case 'sv' : { msg = getString_SV(IDS) ; } break ;  
			case 'tr' : { msg = getString_TR(IDS) ; } break ;  
			case 'ga' : { msg = getString_GA(IDS) ; } break ;  
			
			default : { msg = getString_EN(IDS) ; } break ;
		}
	}
	catch ( e )
	{
		msg = getString_EN(IDS) ;
	}
	return msg;
}
function getString_KO(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "선택된 서비스를<br>모두 선택 해제할 수 없습니다.<br>한 개 이상 선택하세요"; break;

		case 'IDS_ST_BODY_OK' : string = "확인" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "이용 중인 서비스가 없습니다.<br>서비스를 최소한<br>한 개 이상 선택하세요"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "취소"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="새 버전으로 업데이트할까요?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="나중에"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="설정"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="자동 새로고침"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="서비스 실행/해제"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "업데이트" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="없음"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="30분마다"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="1시간마다"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="4시간마다"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="8시간마다"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="하루에 한 번"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "내 계정에 로그인하려면<br>여기를 누르세요"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="상태를 업데이트하지 못하였습니다"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="텍스트를 입력하세요"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="게시 중..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="네트워크 연결<br>상태를 확인하세요"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="네트워크에<br>연결할 수 없습니다"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="재시도"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="지금 실행할 수 없는<br>서비스입니다"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="SIM을 삽입하세요"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="인터넷에 접속합니다.<br>계속할까요?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="SNS 업데이트"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="내용 쓰기"; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="상태 업데이트"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="코멘트 쓰기"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="답장"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="등록"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="로딩 중..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="팔로어에게 리트윗할까요?"; break;
		
		case 'IDS_PB_POP_YES' : string ="예"; break;
		
		case 'IDS_COM_POP_NO' : string ="아니요"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="회원님이 담아갔습니다"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="더 보기"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="코멘트"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Facebook에 업데이트할 수 없습니다. 최대 글자 수 420자를 초과하였습니다"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="MySpace에 업데이트할 수 없습니다. 최대 글자 수 140자를 초과하였습니다"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Twitter에 업데이트할 수 없습니다. 최대 글자 수 140자를 초과하였습니다"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Facebook에 업데이트할 수 없습니다. 최대 글자 수 8000자를 초과하였습니다"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="MySpace에 업데이트할 수 없습니다. 최대 글자 수 500자를 초과하였습니다"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "먼저 로그인하세요"; break;
		
		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "세션이 만료되었습니다"; break;
		
		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "통화 제한이 초과되었습니다"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "컨텐츠가 너무 깁니다"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "허가가 거부되었습니다"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "계정이 확인되지 않았습니다"; break;
		
		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "%s에 추가된 계정이 없습니다. 내 계정에 먼저 로그인하세요"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "코멘트를 더 이상 불러올 수 없습니다"; break;
		
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA는 지원되지 않습니다"; break;
		
		default :
			string="Undefined IDS";
			break;
	}
	return string;
}

function getString_EN(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Unable to uncheck<br>all services.<br>Select at least<br>one service"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "All services off.<br>Select at least<br>one service"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Cancel"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Update to<br>new version?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Later"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Settings"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Auto refresh"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Service on/off"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Update" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="None"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Every 30 minutes"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Every 1 hour"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Every 4 hours"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Every 8 hours"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Once a day"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Tap here to sign in at<br>My accounts"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Failed to update status"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Insert text"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Posting..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Check network<br>access"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Network Connection<br>Error"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Retry"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Service is not <br>available now"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Insert SIM card"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Move to browser.<br>Continue?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Feeds and Updates"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Write something..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Status update"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Add comment"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Reply"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Post"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Loading..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Retweet to your<br>followers?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Yes"; break;
		
		case 'IDS_COM_POP_NO' : string ="No"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Retweeted by you"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Show more"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Comments"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Unable to update to Facebook. Maximum number of 420 characters reached"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Unable to update to MySpace. Maximum number of 140 characters reached"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Unable to update to Twitter. Maximum number of 140 characters reached"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Unable to update to Facebook. Maximum number of 8000 characters reached"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Unable to update to MySpace. Maximum number of 500 characters reached"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Sign in first"; break;
		
		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "session expired"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Call limit exceeded"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Contents too long"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Permission denied"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Unverified account"; break;
		
		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "No accounts added on %s. Sign in at My accounts first"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Unable to load more comments"; break;
		
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA not supported"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_CS(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Není možné zrušit<br>všechny služby.<br>Vyberte alespoň<br>jednu službu"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Všechny služby<br>jsou vypnuté.<br>Vyberte alespoň<br>jednu službu"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Zrušit"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Aktual. na<br>novou verzi?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Později"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Nastavení"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Automatická aktualizace"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Zapnout/vypnout službu"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Aktualizovat" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Žádný"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Každých 30 minut"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Každou hodinu"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Každých 4 hodin"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Každých 8 hodin"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Jednou denně"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Klepněte sem pro<br>přihlášení do Mých účtů"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Nepodařilo se aktualizovat stav"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Vložit text"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Vystavování..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Zkontrolujte přístup<br>k síti"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Síť není dostupná"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Opakovat"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Služba je nedostupná"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Vložte SIM kartu"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Přejde do prohlížeče.<br>Chcete pokračovat?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Zdroje a aktualizace"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Napište něco..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Aktualizace stavu"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Přidat komentář"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Odpověď"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Vystavit"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Nahrávám..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Předat dál svým<br>příznivcům?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Ano"; break;
		
		case 'IDS_COM_POP_NO' : string ="Ne"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Předáno od vás"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Zobrazit další"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Komentáře"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Facebook nelze aktualizovat. Bylo dosaženo maximálního počtu znaků 420"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="MySpace nelze aktualizovat. Bylo dosaženo maximálního počtu znaků 140"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Twitter nelze aktualizovat. Bylo dosaženo maximálního počtu znaků 140"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Facebook nelze aktualizovat. Bylo dosaženo maximálního počtu znaků 8000"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="MySpace nelze aktualizovat. Bylo dosaženo maximálního počtu znaků 500"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Přihlašte se k"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "Relace na vypršela"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Byl překročen limit hovorů"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Obsah je příliš dlouhý"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Povolení bylo odepřeno"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Neověřený účet"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Do %s nebyly přidány žádné účty. Nejprve se přihlaste do služby Moje účty"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Další komentáře nelze načíst"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "Funkce CAPTCHA není podporována"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_DA(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Kan ikke fjerne<br>markering af alle tjenester.<br>Vælg mindst<br>en tjeneste"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Alle tjenester fra.<br>Vælg mindst<br>en tjeneste"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Annuller"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Opdater til <br>ny version?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Senere"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Indstillinger"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Automatisk opdatering"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Tjeneste til/fra"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Opdatér" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Ingen"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Hvert 30 minut"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Hver time"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Hver 4 time"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Hver 8 time"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="En gang om dagen"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Tryk her for at logge<br>på Mine konti"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Kunne ikke opdatere status"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Indsæt tekst"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Posterer..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Tjek netværksadgang"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Netværk ikke<br>tilgængeligt"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Prøv igen"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Tjenesten er ikke<br>tilgængelig nu"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Indsæt SIM-kort"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Flyt til browser.<br>Fortsæt?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Feeds og opdateringer"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Skriv noget..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Statusopdatering"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Tilføj kommentar"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Svar"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Post"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Indlæser data"; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Genbrug til<br>dine følgesvende?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Ja"; break;
		
		case 'IDS_COM_POP_NO' : string ="Nej"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Genbrugt af dig"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Vis mere"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Kommentarer"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Der kunne ikke opdateres til Facebook. Det maksimale antal 420-tegn er nået"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Der kunne ikke opdateres til MySpace. Det maksimale antal 140-tegn er nået"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Der kunne ikke opdateres til Twitter. Det maksimale antal 140-tegn er nået"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Der kunne ikke opdateres til Facebook. Det maksimale antal 8000-tegn er nået"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Der kunne ikke opdateres til MySpace. Det maksimale antal 500-tegn er nået"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Log på først"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "session udløbet"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Opkaldsgrænse overskredet"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Indholdet er for langt"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Tilladelse afslået"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Ikke-bekræftet konto"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Ingen konto tilføjet den %s. Log først ind på Mine konti"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Kan ikke indlæse flere kommentarer"; break;
						
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA understøttes ikke"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_NL(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Kan niet selectie<br>van alle services opheffen.<br>Selecteer ten minste<br>één service"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Alle services uit.<br>Selecteer ten minste<br>één service"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Annuleren"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Bijw. naar <br>nieuwe versie?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Later"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Instellingen"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Automatisch vernieuwen"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Service aan/uit"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Bijwerken" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Geen"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Om de 30 minuten"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Elk uur"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Om de 4 uur"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Om de 8 uur"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Eenmaal per dag"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Tik hier voor aanmelden<br>bij Mijn accounts"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Kan status niet wijzigen"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Tekst invoegen"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Plaatsen..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Controleer<br>netwerktoegang"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Netwerk niet<br>beschikbaar"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Opnieuw"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Service is nu<br>niet beschikbaar"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Plaats SIM-kaart"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Verplaatsen naar browser.<br>Doorgaan?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Feeds en updates"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Schrijf iets..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Status bijwerken"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Opmerking toevoegen"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Antwoord"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Plaatsen"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Laden..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Volgers retweeten?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Ja"; break;
		
		case 'IDS_COM_POP_NO' : string ="Nee"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Geretweet door u"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Meer tonen"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Opmerkingen"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Kan niet bijwerken naar Facebook. Maximumaantal van 420 tekens bereikt"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Kan niet bijwerken naar MySpace. Maximumaantal van 140 tekens bereikt"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Kan niet bijwerken naar Twitter. Maximumaantal van 140 tekens bereikt"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Kan niet bijwerken naar Facebook. Maximumaantal van 8000 tekens bereikt"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Kan niet bijwerken naar MySpace. Maximumaantal van 500 tekens bereikt"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Meld u eerst aan bij"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "sessie verlopen"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Limiet voor<br>oproepen overschreden"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Inhoud te lang"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Toestemming geweigerd"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Niet-geverifieerde account"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Geen accounts toegevoegd op %s. Meld u eerst aan bij Mijn accounts"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Kan niet meer opmerkingen laden"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA niet ondersteund"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_FI(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Kaikkien palveluiden<br>valintaa ei voi poistaa.<br>Valitse vähintään<br>yksi palvelu"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Kaikki palvelut<br>on poistettu käytöstä.<br>Valitse vähintään<br>yksi palvelu"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Peruuta"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Päiv. uuteen <br>versioon?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Myöhemmin"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Asetukset"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Automaattinen päivitys"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Palvelu käytössä / ei käytössä"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Päivitä" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Ei mitään"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="30 minuutin välein"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="1 tunnin välein"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="4 tunnin välein"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="8 tunnin välein"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Kerran päivässä"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Kirjaudu omille tileille<br>napauttamalla tätä"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Tilan päivittäminen epäonnistui"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Lisää teksti"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Lähetetään..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Tarkista verkon<br>käyttöoikeus"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Verkko ei saatavilla"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Uud."; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Palvelu ei ole<br>käytettävissä juuri nyt"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Aseta SIM-kortti"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Siirry selaimeen.<br>Jatketaanko?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Syötteet ja päivitykset"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Kirjoita jotain..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Tilan päivitys"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Lisää kommentti"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Vastaa"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Lähetä"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Ladataan..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Tweetataanko seuraajat<br>uudelleen?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Kyllä"; break;
		
		case 'IDS_COM_POP_NO' : string ="Ei"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Olet tweetannut uudelleen"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Näytä lisää"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Kommentit"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Sovellusta Facebook ei voi päivittää. 420 merkin enimmäismäärä on saavutettu"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Sovellusta MySpace ei voi päivittää. 140 merkin enimmäismäärä on saavutettu"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Sovellusta Twitter ei voi päivittää. 140 merkin enimmäismäärä on saavutettu"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Sovellusta Facebook ei voi päivittää. 8000 merkin enimmäismäärä on saavutettu"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Sovellusta MySpace ei voi päivittää. 500 merkin enimmäismäärä on saavutettu"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Kirjaudu ensin<br>sisään kohteeseen"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "istunto on päättynyt"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Puhelurajoitus ylitetty"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Sisältö on liian pitkä"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Lupa evätty"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Vahvistamaton tili"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Tilejä ei ole lisätty palveluun %s. Kirjaudu ensin Omat tilit -sivulla sisään"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Lisää kommentteja ei voi ladata"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA-toimintoa ei tueta"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_FR(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Impossible de décocher<br>tous les services.<br>Sélectionnez-en<br>au moins un"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Tous les services<br>sont désactivés.<br>Sélectionnez-en<br>au moins un"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Annuler"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Mettre à jour ?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Plus tard"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Paramètres"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Actualisation automatique"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Service activé/désactivé"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Mettre à jour" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Aucun"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Toutes les 30 minutes"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Toutes les heures"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Toutes les 4 heures"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Toutes les 8 heures"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Une fois par jour"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Appuyez ici pour vous<br>connecter à Mes comptes"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Impossible de mettre à jour le statut"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Insérer texte"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Affichage..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Vérifiez l'accès<br>au réseau"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Erreur connexion<br>réseau"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Réessayer"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Service indisponible<br>pour le moment"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Insérer la carte SIM"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Déplacer dans le navigateur.<br>Continuer ?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Flux et mises à jour"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Ecrire quelque chose..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Mettre à jour le statut"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Ajouter commentaire"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Répondre"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Poster"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Chargement..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Retweeter vers vos<br>followers ?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Oui"; break;
		
		case 'IDS_COM_POP_NO' : string ="Non"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Retweeté par vous"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Afficher plus"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Commentaires"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Mise à jour impossible dans Facebook. Nombre maximum de 420 caractères atteint"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Mise à jour impossible dans MySpace. Nombre maximum de 140 caractères atteint"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Mise à jour impossible dans Twitter. Nombre maximum de 140 caractères atteint"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Mise à jour impossible dans Facebook. Nombre maximum de 8000 caractères atteint"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Mise à jour impossible dans MySpace. Nombre maximum de 500 caractères atteint"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Connectez-vous d'abord à"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "La session a expiré"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Limite d'appel dépassée"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Contenu trop long"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Autorisation refusée"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Compte non vérifié"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Aucun compte ajouté sur %s. Connectez-vous d'abord à Mes comptes"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Chargement de commentaires supplémentaires impossible"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA non pris en charge"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_DE(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Auswahl für alle Dienste<br>entfernen nicht möglich.<br>Wählen Sie mindestens<br>einen Dienst aus"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Alle Dienste aus.<br>Wählen Sie mindestens<br>einen Dienst aus"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Abbrechen"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Auf neue Version<br> akt.?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Später"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Einstellungen"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Automatische Aktualisierung"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Dienst ein/aus"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Aktualisieren" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Keiner"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Alle 30 Minuten"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Jede Stunde"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Alle 4 Stunden"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Alle 8 Stunden"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Einmal am Tag"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Tippen Sie hier,<br>um sich bei Eigene<br>Konten anzumelden"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Status konnte nicht<br>aktualisiert werden"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Text einfügen"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Posten..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Netzzugriff überprüfen"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Netzwerk-<br>verbindungsfehler"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Wiederholen"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Dienst ist derzeit<br>nicht verfügbar"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="SIM-Karte einsetzen"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Zum Browser wechseln.<br>Fortfahren?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Feeds und Aktualisierung"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Schreib etwas..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Statusaktualisierung"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Kommentar hinzufügen"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Antworten"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Veröff."; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Ladevorgang läuft"; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="An deine Follower<br>retweeten?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Ja"; break;
		
		case 'IDS_COM_POP_NO' : string ="Nein"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Von dir retweetet"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Mehr anzeigen"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Kommentare"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Aktualisierung auf Facebook nicht möglich. Maximale Anzahl an 420-Zeichen erreicht."; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Aktualisierung auf MySpace nicht möglich. Maximale Anzahl an 140-Zeichen erreicht."; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Aktualisierung auf Twitter nicht möglich. Maximale Anzahl an 140-Zeichen erreicht."; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Aktualisierung auf Facebook nicht möglich. Maximale Anzahl an 8000-Zeichen erreicht."; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Aktualisierung auf MySpace nicht möglich. Maximale Anzahl an 500-Zeichen erreicht."; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Zuerst bei anmelden"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "Sitzung abgelaufen"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Anrufbeschränkung überschritten"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Inhalte zu lang"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Berechtigung abgelehnt"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Nicht verifiziertes Konto"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Keine Konten zu %s hinzugefügt. Melden Sie sich zuerst bei “Eigene Konten” an"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Es können keine Kommentare mehr geladen werden"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA nicht unterstützt"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_EL(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Δεν ήταν δυνατή<br>η κατάργηση της επιλογής<br>όλων των υπηρεσιών.<br>Επιλέξτε τουλάχιστον<br>μία υπηρεσία"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Όλες οι υπηρεσίες<br>είναι απενεργοποιημένες.<br>Επιλέξτε τουλάχιστον<br>μία υπηρεσία"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Ακύρωση"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Ενημέρωση σε νέα <br>έκδοση;"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Αργότερα"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Ρυθμίσεις"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Αυτόματη ανανέωση"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Ενεργ./απεν. υπηρεσίας"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Ενημέρωση" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Κανένα"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Κάθε 30 λεπτά"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Κάθε 1 ώρα"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Κάθε 4 ώρες"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Κάθε 8 ώρες"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Μία φορά την ημέρα"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Πατήστε εδώ για<br>να συνδεθείτε στους<br>λογαριασμούς σας"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Η ενημέρωση της κατάστασης απέτυχε"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Εισαγωγή κειμένου"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Ανάρτηση..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Ελέγξτε την<br>πρόσβαση στο δίκτυο"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Δίκτυο μη διαθέσιμο"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Επανάληψη"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Μη διαθέσιμη υπηρεσία"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Τοποθετήστε την<br>κάρτα SIM"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Μετακίνηση στο<br>πρόγραμμα περιήγησης.<br>Συνέχεια;"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Τροφοδοσίες και ενημέρωση"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Γράψτε κάτι..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Ενημέρωση κατάστασης"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Προσθήκη σχολίου"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Απάντηση"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Ανάρτηση"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Φόρτωση..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Retweet του μηνύματος<br>στους οπαδούς σας;"; break;
		
		case 'IDS_PB_POP_YES' : string ="Ναι"; break;
		
		case 'IDS_COM_POP_NO' : string ="Όχι"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Εστάλη μέσω retweet από εσάς"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Εμφαν. περισσότ."; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Σχόλια"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Δεν είναι δυνατή η ενημέρωση σε Facebook. Συμπληρώθηκε ο μέγιστος αριθμός των 420 χαρακτήρων"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Δεν είναι δυνατή η ενημέρωση σε MySpace. Συμπληρώθηκε ο μέγιστος αριθμός των 140 χαρακτήρων"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Δεν είναι δυνατή η ενημέρωση σε Twitter. Συμπληρώθηκε ο μέγιστος αριθμός των 140 χαρακτήρων"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Δεν είναι δυνατή η ενημέρωση σε Facebook. Συμπληρώθηκε ο μέγιστος αριθμός των 8000 χαρακτήρων"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Δεν είναι δυνατή η ενημέρωση σε MySpace. Συμπληρώθηκε ο μέγιστος αριθμός των 500 χαρακτήρων"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Συνδεθείτε πρώτα στο"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "Η περίοδος λειτουργίας<br>του έληξε"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Υπέρβαση ορίου κλήσεων"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Τα περιεχόμενα είναι<br>υπερβολικά μεγάλα"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Δεν έχετε<br>δικαίωμα πρόσβασης"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Μη επαληθευμένος<br>λογαριασμός"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Δεν προστέθηκαν λογαριασμοί στο %s. Συνδεθείτε πρώτα στην ενότητα “Οι λογαριασμοί μου”"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Δεν είναι δυνατή η φόρτωση επιπλέον σχολίων"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "Το CAPTCHA δεν υποστηρίζεται"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_HU(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Nem törölhető az összes<br>szolgáltatás kijelölése.<br>Jelöljön ki legalább<br>egy szolgáltatást"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Minden szolgáltatás<br>kikapcsolva.<br>Jelöljön ki legalább<br>egy szolgáltatást"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Mégse"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Frissít az új <br>verzióra?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Később"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Beállítások"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Automatikus frissítés"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Szolgáltatás be/ki"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Frissítés" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Nincs"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="30 percenként"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="1 óránként"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="4 óránként"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="8 óránként"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Naponta egyszer"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Érintse meg itt<br>a Saját fiókokba<br>való bejelentkezéshez"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Nem sikerült frissíteni az állapotot"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Szöveg beszúrása"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Küldés..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Ellenőrizze a hálózati<br>hozzáférést"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Hálózati csatlakozási<br>hiba"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Újra"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="A szolgáltatás jelenleg<br>nem elérhető"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Helyezzen be<br>SIM-kártyát"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Áthelyezés a böngészőbe.<br>Folytatja?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Információk és frissítések"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Írjon valamit..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Állapot frissítése"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Megjegyzés hozzáadása"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Válaszol"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Küldés"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Betöltés"; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Továbbadja a<br>követőinek?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Igen"; break;
		
		case 'IDS_COM_POP_NO' : string ="Nem"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Ön adta tovább"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Több látható"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Megjegyzések"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Nem lehet frissíteni a következőre: Facebook. Elérte a karakterek maximális számát (420)"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Nem lehet frissíteni a következőre: MySpace. Elérte a karakterek maximális számát (140)"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Nem lehet frissíteni a következőre: Twitter. Elérte a karakterek maximális számát (140)"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Nem lehet frissíteni a következőre: Facebook. Elérte a karakterek maximális számát (8000)"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Nem lehet frissíteni a következőre: MySpace. Elérte a karakterek maximális számát (500)"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Előbb jelentkezzen be a(z) szolgáltatásba"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "A kapcsolat lejárt"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Túllépte az üzenetkorlátot"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "A tartalom túl hosszú"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Engedély megtagadva"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Nem ellenőrzött fiók"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Nincs hozzáadva fiók a(z) %s szolgáltatónál. Előbb jelentkezzen be a Saját fiókokba"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Több megjegyzést nem lehet betölteni"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA nem támogatott"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_IT(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Impossibile deselezionare<br>tutti i servizi.<br>Selezionare almeno<br>un servizio"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Tutti i<br>servizi disattivati.<br>Selezionare almeno<br>un servizio"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Annulla"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Aggiornare a nuova <br>vers.?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Più tardi"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Impostazioni"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Aggiornamento automatico"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Servizio sì/no"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Aggiorna" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Nessuno"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Ogni 30 minuti"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Ogni ora"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Ogni 4 ore"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Ogni 8 ore"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Una volta al giorno"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Toccare qui per accedere<br>a Account personali"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Impossibile aggiornare stato"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Inserisci testo"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Pubbl. post..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Verificare accesso<br>alla rete"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Rete non disponibile"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Riprova"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Servizio attualmente<br>non disponibile"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Inserire scheda SIM"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Passa a browser.<br>Continuare?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Notifiche e aggiornamenti"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Scrivi qualcosa..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Aggiornamento di stato"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Agg. commento"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Rispondi"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Pubbl."; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Caricamento"; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Retweet ai<br>sostenitori?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Sì"; break;
		
		case 'IDS_COM_POP_NO' : string ="No"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Retweet utente"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Mostra altro"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Commenti"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Impossibile aggiornare Facebook. Raggiunto numero massimo di 420 caratteri"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Impossibile aggiornare MySpace. Raggiunto numero massimo di 140 caratteri"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Impossibile aggiornare Twitter. Raggiunto numero massimo di 140 caratteri"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Impossibile aggiornare Facebook. Raggiunto numero massimo di 8000 caratteri"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Impossibile aggiornare MySpace. Raggiunto numero massimo di 500 caratteri"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Accedere prima a"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "Sessione scaduta"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Limite chiamate superato"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Contenuti troppo lunghi"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Permesso negato"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Account non verificato"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Nessun account aggiunto a %s. Accedere prima ad Account personali"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Impossibile caricare altri commenti"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA non supportato"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_NO(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Kan ikke fjerne merker<br>for alle tjenester.<br>Velg minst en tjeneste"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Alle tjenester av.<br>Velg minst en tjeneste"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Avbryt"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Oppdatere til ny <br>versjon?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Senere"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Innstillinger"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Autooppdatering"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Tjeneste på/av"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Oppdater" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Ingen"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Hvert 30 minutt"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Hver 1. time"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Hver 4 time"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Hver 8 time"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="En gang hver dag"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Trykk her for å logge<br>på Mine kontoer"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Kunne ikke oppdatere status"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Sett inn tekst"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Legger ut..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Kontroller<br>nettverkstilgang"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Nettverket er ikke<br>tilgjengelig"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Prøv igjen"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Tjenesten er ikke<br>tilgjengelig nå"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Sett inn SIM-kort"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Flytt til nettleser.<br>Fortsette?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Feeder og oppdateringer"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Skriv noe..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Statusoppdatering"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Legg til kommentar"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Svar"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Post"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Åpner..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Twitre på nytt til<br>dine følgere?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Ja"; break;
		
		case 'IDS_COM_POP_NO' : string ="Nei"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Twitret på nytt av deg"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Vis mer"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Kommentarer"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Kan ikke oppdatere til Facebook. Maksimalt antall 420 tegn er nådd"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Kan ikke oppdatere til MySpace. Maksimalt antall 140 tegn er nådd"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Kan ikke oppdatere til Twitter. Maksimalt antall 140 tegn er nådd"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Kan ikke oppdatere til Facebook. Maksimalt antall 8000 tegn er nådd"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Kan ikke oppdatere til MySpace. Maksimalt antall 500 tegn er nådd"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Logg deg på først"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "økt har utløpt"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Anropsgrense oversteget"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Innhold for langt"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Tillatelse avslått"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Ubekreftet konto"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Ingen kontoer lagt til på %s. Logg på Mine kontoer først"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Kan ikke åpne flere kommentarer"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA støttes ikke"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_PL(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Nie można wyłączyć<br>wszystkich usług.<br>Wybierz co najmniej<br>jedną usługę"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Wszystkie usługi wyłączone.<br>Wybierz co najmniej<br>jedną usługę"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Anuluj"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Zaktual. do nowej <br>wersji?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Później"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Ustawienia"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Automatyczne odświeżanie"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Włączanie/wyłączanie usługi"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Uaktualnij" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Brak"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Co 30 min"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Co 1 godzinę"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Co 4 godz"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Co 8 godz"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Raz dziennie"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Dotknij tutaj,<br>aby zalogować się<br>w Moich kontach"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Nie można zaktualizować statusu"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Wstaw tekst"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Wysyłanie..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Sprawdź dostęp<br>do sieci"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Sieć niedostępna"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Ponów"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Usługa jest<br>teraz niedostępna"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Włóż kartę SIM"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Przejdź do przeglądarki.<br>Kontynuować?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Kanały i aktualizacja"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Napisz coś..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Aktualizacja stanu"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Dodaj komentarz"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Odpowiedz"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Publikuj"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Ładuję..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Przesłać dalej<br>do śledzących?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Tak"; break;
		
		case 'IDS_COM_POP_NO' : string ="Nie"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Przesł. dalej p. użytkownika"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Pokaż więcej"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Komentarze"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Nie można zaktualizować do wartości Facebook. Osiągnięto maksymalną liczbę znaków (420)"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Nie można zaktualizować do wartości MySpace. Osiągnięto maksymalną liczbę znaków (140)"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Nie można zaktualizować do wartości Twitter. Osiągnięto maksymalną liczbę znaków (140)"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Nie można zaktualizować do wartości Facebook. Osiągnięto maksymalną liczbę znaków (8000)"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Nie można zaktualizować do wartości MySpace. Osiągnięto maksymalną liczbę znaków (500)"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Zaloguj się<br>najpierw do serwisu"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "Sesja serwisu wygasła"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Przekroczono limit połączeń"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Zawartość zbyt długa"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Nie udzielono zezwolenia"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Konto niezweryfikowane"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Nie dodano kont %s. Najpierw zaloguj się w Moich kontach"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Nie można załadować więcej komentarzy"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA nie jest obsługiwany"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_PT(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Impossível desmarcar<br>todos os serviços.<br>Seleccionar pelo<br>menos um serviço"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Todos os<br>serviços desligados.<br>Seleccionar pelo<br>menos um serviço"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Cancelar"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Actualiz. p/ nova <br>versão?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Mais tar."; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Definições"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Actualização automática"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Ligar/desligar Serviço"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Actualizar" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Nenhum"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Cada 30 minutos"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Cada 1 hora"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Todas 4 horas"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Todas 8 horas"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Diariamente"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Toque aqui para<br>iniciar sessão em As<br>minhas contas"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Falha ao actualizar estado"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Inserir texto"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="A publicar..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Verificar o acesso à rede"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Erro de ligação"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Retroceder"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Serviço indisponível agora"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Insira o cartão SIM"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Mover para o browser.<br>Continuar?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Feeds e actualizações"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Escrever algo..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Actualização do estado"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Adicionar comentário"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Responder"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Publicar"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="A carregar"; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Retweetar para os<br>seus seguidores?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Sim"; break;
		
		case 'IDS_COM_POP_NO' : string ="Não"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Retweet. por si"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Mostrar mais"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Comentários"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Impossível actualizar para Facebook. Número máximo de 420 caracteres atingido"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Impossível actualizar para MySpace. Número máximo de 140 caracteres atingido"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Impossível actualizar para Twitter. Número máximo de 140 caracteres atingido"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Impossível actualizar para Facebook. Número máximo de 8000 caracteres atingido"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Impossível actualizar para MySpace. Número máximo de 500 caracteres atingido"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Inicie primeiro sessão no"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "Sessão do expirou"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Limite de chamadas excedido"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Conteúdo demasiado longo"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Permissão negada"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Conta não verificada"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Nenhumas contas adicionadas em %s. Comece por iniciar uma sessão em As minhas contas"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Impossível carregar mais comentários"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA não suportada"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_SK(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Nedá sa zrušiť<br>výber všetkých služieb.<br>Vyberte aspoň<br>jednu službu"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Všetky služby<br>sú vypnuté.<br>Vyberte aspoň<br>jednu službu"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Zrušiť"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Aktualiz. na novú <br>verziu?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Neskôr"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Nastavenia"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Automatické obnovenie"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Zapnúť/vypnúť službu"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Aktualizovať" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Žiadny"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Po každých 30 minútach"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Každú hodinu"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Každých 4 hodín"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Každých 8 hodín"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Raz denne"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Ťuknite sem na prihlásenie<br>do služby Moje kontá"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Nepodarilo sa aktualizovať stav"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Vstavi besedilo"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Uverejňuje sa..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Skontrolujte prístup<br>na sieť"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Chyba pripojenia k sieti"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Opakovať"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Služba je<br>momentálne nedostupná"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Vložte SIM kartu"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Zobrazí sa prehliadač.<br>Pokračovať?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Informačné kanály a aktualizácie"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Napíšte niečo..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Aktualizácia stavu"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Pridať komentár"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Odpoveď"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Uverejniť"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Načítava sa..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Preposlať vašim<br>sledovateľom?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Áno"; break;
		
		case 'IDS_COM_POP_NO' : string ="Nie"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Preposlané vami"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Zobraziť ďalšie"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Komentáre"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Aplikácia Facebook sa nedá aktualizovať. Dosiahol sa maximálny počet 420 znakov"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Aplikácia MySpace sa nedá aktualizovať. Dosiahol sa maximálny počet 140 znakov"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Aplikácia Twitter sa nedá aktualizovať. Dosiahol sa maximálny počet 140 znakov"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Aplikácia Facebook sa nedá aktualizovať. Dosiahol sa maximálny počet 8000 znakov"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Aplikácia MySpace sa nedá aktualizovať. Dosiahol sa maximálny počet 500 znakov"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Najprv sa prihláste v službe"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "Platnosť relácie služby vypršala"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Limit volaní prekročený"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Obsah je príliš dlhý"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Povolenie odmietnuté"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Neoverené konto"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Nie sú pridané žiadne kontá služby %s. Najprv sa prihláste v menu Moje kontá"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Nedajú sa načítať ďalšie komentáre"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA sa nepodporuje"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_ES(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "No se pueden desmarcar<br>todos los servicios.<br>Elija al menos uno"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Todos los servicios<br>están desactivados.<br>Seleccione al<br>menos un servicio"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Cancelar"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="¿Actualiz.<br>a nueva vers?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Más tarde"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Ajustes"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Actualización automática"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Servicio act/desact"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Actualizar" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Ninguno"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Cada 30 minutos"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Cada hora"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Cada 4 horas"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Cada 8 horas"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Una vez al día"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Haga clic aquí para iniciar<br>sesión en Mis cuentas"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Error al actualizar estado"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Insertar texto"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Enviando..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Compruebe el acceso<br>a la red"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Red no disponible"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Reintentar"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="El servicio no está<br>disponible en este momento"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Introducir tarjeta SIM"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Mover a navegador.<br>¿Continuar?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Fuentes y actualización"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Escribir algo..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Actualización de estado"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Añadir comentario"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Responder"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Publicar"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Cargando..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="¿Reenviar a sus<br>seguidores?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Sí"; break;
		
		case 'IDS_COM_POP_NO' : string ="No"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Reenviado por usted"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Mostrar más"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Comentarios"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="No se puede ampliar a Facebook. Número máximo de caracteres de 420 alcanzado"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="No se puede ampliar a MySpace. Número máximo de caracteres de 140 alcanzado"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="No se puede ampliar a Twitter. Número máximo de caracteres de 140 alcanzado"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="No se puede ampliar a Facebook. Número máximo de caracteres de 8000 alcanzado"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="No se puede ampliar a MySpace. Número máximo de caracteres de 500 alcanzado"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Iniciar sesión antes en"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "La sesión de ha caducado"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Límite de llamadas excedido"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Contenido demasiado largo"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Permiso denegado"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Cuenta no verificada"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Ninguna cuenta añadida en %s. Inicie sesión en Mis cuentas primero"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "No se pueden cargar más comentarios"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA no admitido"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
function getString_SV(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Det går inte att<br>avmarkera alla tjänster.<br>Välj minst en tjänst"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Alla tjänster av.<br>Välj minst en tjänst"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Avbryt"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Uppdatera t. ny <br>version?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Senare"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Inställningar"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Uppdatera automatiskt"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Tjänst på/av"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Uppdatera" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Ingen"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Var 30 minut"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Varje timme"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Var 4 timme"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Var 8 timme"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="En gång om dagen"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Tryck här för att logga<br>in i Mina konton"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Det gick inte att uppdatera status"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Infoga text"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Skickar..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Kontrollera<br>nätverksåtkomst"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Nätverket ej <br>tillgängligt"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Försök igen"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Tjänsten är inte<br>tillgänglig för tillfället"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Sätt i SIM-kort"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Flytta till webbläsare.<br>Fortsätta?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Feeds och uppdateringar"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Skriv något..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Statusuppdatering"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Lägg till kommentar"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Svara"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Anslå"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Laddar..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Tweeta om till<br>dina följare?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Ja"; break;
		
		case 'IDS_COM_POP_NO' : string ="Nej"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Omtweetat av dig"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Visa mer"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Kommentarer"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Det går inte att uppdatera till Facebook. Högsta antal, 420 tecken har uppnåtts"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Det går inte att uppdatera till MySpace. Högsta antal, 140 tecken har uppnåtts"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Det går inte att uppdatera till Twitter. Högsta antal, 140 tecken har uppnåtts"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Det går inte att uppdatera till Facebook. Högsta antal, 8000 tecken har uppnåtts"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Det går inte att uppdatera till MySpace. Högsta antal, 500 tecken har uppnåtts"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Logga först in på"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "sessionen upphörde att gälla"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Samtalsgränsen överskreds"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "För långt innehåll"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Tillstånd nekades"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Ej verifierat konto"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Inga konton tillagda i %s. Logga in i Mina konton först"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Kan inte läsa in fler kommentarer"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "Det finns inget stöd för CAPTCHA"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}

function getString_TR(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Tüm hizmetlerin<br>seçimi kaldırılamıyor.<br>En az bir hizmet seçin"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Tüm hizmetler kapalı.<br>En az bir hizmet seçin"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "İptal"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Yeni sürüme <br>güncellensin?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Sonra"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Ayarlar"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Otomatik yenileme"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Servis açık/kapalı"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Güncelle" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Hiçbiri"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Her 30 dakikada bir"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="1 saatte bir"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Her 4 saat"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Her 8 saat"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Günde bir kez"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Hesaplarıma oturum açmak<br>için buraya dokunun"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Durum güncellenemiyor"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Metin ekle"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Gönderiliyor..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Ağ erişimini kontrol et"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Network bağlantı<br>hatası"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Y.dene"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Hizmete şu<br>anda erişilemiyor"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Lütfen SIM kartı takın"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Tarayıcıya taşı.<br>Devam?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Kaynaklar ve güncellemeler"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Bir şey yaz..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Durum güncelleme"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Yorum ekle"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Cevapla"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Yorum"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Yükleniyor..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Takipçilerinize<br>retweet'lensin mi?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Evet"; break;
		
		case 'IDS_COM_POP_NO' : string ="Hayır"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Sizin tarafınızdan retweet'lendi"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Daha göster"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Yorumlar"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Facebook güncellenemiyor. Maksimum 420 karakter sayısına ulaşıldı"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="MySpace güncellenemiyor. Maksimum 140 karakter sayısına ulaşıldı"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Twitter güncellenemiyor. Maksimum 140 karakter sayısına ulaşıldı"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Facebook güncellenemiyor. Maksimum 8000 karakter sayısına ulaşıldı"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="MySpace güncellenemiyor. Maksimum 500 karakter sayısına ulaşıldı"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Önce oturumunu aç"; break;

		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "oturumunun süresi doldu"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Arama sınırı aşıldı"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "İçerik çok uzun"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "İzin reddedildi"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Doğrulanmamış hesap"; break;

		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "%s için hesap eklenmedi. Öncelikle Hesaplarım'da oturum açın"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Daha fazla yorum yüklenemiyor"; break;
				
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "CAPTCHA desteklenmiyor"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}

function getString_GA(IDS)
{
	var string="";
	switch(IDS)
	{
		case 'IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE' : string = "Ní féidir an tic a bhaint de gach seirbhís. Roghnaigh seirbhís amháin ar a laghad"; break;

		case 'IDS_ST_BODY_OK' : string = "OK" ; break;
		
		case 'IDS_WGT_POP_ALL_SERVICES_OFF_SELECT_AT_LEAST_ONE_SERVICE' : string = "Gach seirbhís casta as. Roghnaigh seirbhís amháin ar a laghad"; break;
		
		case 'IDS_COM_POP_CANCEL' : string = "Cuir ar ceal"; break;
		
		case 'IDS_WGT_POP_UPDATE_TO_NEW_VERSION_Q' : string ="Nuashonraigh go leagan nua?"; break;
		
		case 'IDS_MSGF_SK_LATER' : string ="Ar Ball"; break; 

		case 'IDS_WGT_HEADER_SETTINGS' : string ="Socruithe"; break;
		
		case 'IDS_WGT_OPT_AUTO_REFRESH' : string ="Athnuachan uathoibríoch"; break;
		
		case 'IDS_WGT_HEADER_SERVICE_ON_OFF' : string ="Seirbhís ar siúl/as"; break;
		
		case 'IDS_WGT_SK_UPDATE' : string = "Nuashonraigh" ; break;
		
		case 'IDS_IM_POP_NONE' : string ="Dada"; break;
		
		case 'IDS_WGT_POP_EVERY_30_MINUTES' : string ="Gach 30 nóiméad"; break;
		
		case 'IDS_WGT_POP_EVERY_1_HOURS' : string ="Gach 1 uair an chloig"; break;
		
		case 'IDS_WGT_POP_EVERY_4_HOURS' : string ="Gach 4 uair an chloig"; break;
		
		case 'IDS_WGT_POP_EVERY_8_HOURS' : string ="Gach 8 uair an chloig"; break;
		
		case 'IDS_WGT_POP_ONCE_A_DAY' : string ="Uair sa lá"; break;

		case 'IDS_PB_BODY_FACEBOOK' : string ="Facebook"; break;
		
		case 'IDS_PB_BODY_MYSPACE' : string ="MySpace"; break;
		
		case 'IDS_PB_BODY_TWITTER' : string ="Twitter"; break;
		
		case 'IDS_WGT_BODY_TAP_HERE_TO_SIGN_IN_AT_MY_ACCOUNTS' : string = "Tapáil anseo le síniú isteach ar Mo chuntais"; break;

		case 'IDS_WGT_POP_FAILED_TO_UPDATE_STATUS' : string ="Theip ar stádas a nuashonrú"; break;

		case 'IDS_WGT_POP_INSERT_TEXT' : string ="Ionsáigh téacs"; break;
		
		case 'IDS_WGT_POP_POSTING_ING' : string ="Ag postáil..."; break;
		
		case 'IDS_WGT_POP_CHECK_NETWORK_ACCESS' : string ="Seiceáil rochtain líonra"; break;
		
		case 'IDS_WGT_POP_NETWORK_CONNECTION_ERROR_ACCU' : string ="Earráid leis an nasc líonra"; break;
		
		case 'IDS_CALL_POP_RETRY' : string ="Triail arís"; break;
		
		case 'IDS_DVBH_POP_SERVICE_IS_NOT_AVAILABLE_NOW' : string ="Níl Seirbhís ar fáil faoi láthair"; break;
		
		case 'IDS_COM_POP_INSERT_SIM' : string ="Ionsáigh cárta SIM"; break;
		
		case 'IDS_WGT_POP_MOVE_TO_BROWSER_CONTINUE_Q' : string ="Bog go brabhsálaí. Ar aghaidh?"; break;
		
		case 'DOWNLOAD_FACEBOOK' : string ="Please download<br>Facebook"; break;
		case 'DOWNLOAD_TWITTER' : string ="Please download<br>Twitter"; break;

		case 'IDS_WGT_HEADER_FEEDS_AND_UPDATE' : string ="Fothaí agus nuashonruithe"; break;
		
		case 'IDS_WGT_BODY_WRITE_SOMETHING_ING' : string ="Scríobh rud éigin..."; break;
		
		case 'IDS_WGT_HEADER_STATUS_UPDATE' : string ="Nuashonrú stádais"; break;
		
		case 'IDS_WGT_HEADER_ADD_COMMENT' : string ="Déan trácht"; break;
		
		case 'IDS_TW_HEADER_REPLY' : string ="Freagair"; break;
		
		case 'IDS_WGT_BUTTON_POST' : string ="Postáil"; break;
		
		case 'IDS_FB_POP_LOADING_ING' : string ="Ag lódáil..."; break;
		
		case 'IDS_WGT_POP_RETWEET_TO_YOUR_FOLLOWERS_Q' : string ="Athsheol chuig do lucht leanúna?"; break;
		
		case 'IDS_PB_POP_YES' : string ="Déan é"; break;
		
		case 'IDS_COM_POP_NO' : string ="Ná déan é"; break;
		
		case 'IDS_WGT_BODY_RETWEETED_BY_YOU' : string ="Ábhar bainte agat"; break;
		
		case 'IDS_TW_SK3_SHOW_MORE' : string ="Taispeáin eile"; break;
		
		case 'IDS_WGT_HEADER_COMMENTS' : string ="Tráchtanna"; break;
		
		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED' : string ="Ní féidir nuashonrú chuig Facebook. Uaslíon 420 carachtar bainte amach"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Ní féidir nuashonrú chuig MySpace. Uaslíon 140 carachtar bainte amach"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED' : string ="Ní féidir nuashonrú chuig Twitter. Uaslíon 140 carachtar bainte amach"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED' : string ="Ní féidir nuashonrú chuig Facebook. Uaslíon 8000 carachtar bainte amach"; break;

		case 'IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_500_CHARACTERS_REACHED' : string ="Ní féidir nuashonrú chuig MySpace. Uaslíon 500 carachtar bainte amach"; break;
		
		case 'IDS_WGT_POP_SIGN_IN_FIRST' : string = "Sínigh isteach i dtosach"; break;
		
		case 'IDS_MA_POP_FACEBOOK_SESSION_EXPIRED' : string = "seisiún as feidhm"; break;

		case 'IDS_WGT_POP_CALL_LIMIT_EXCEEDED' : string = "Teorainn na nglaonna sáraithe"; break;

		case 'IDS_WGT_POP_CONTENTS_TOO_LONG' : string = "Inneachar rófhada"; break;

		case 'IDS_WGT_POP_PERMISSION_DENIED' : string = "Cead séanta"; break;

		case 'IDS_WGT_POP_UNVERIFIED_ACCOUNT' : string = "Cuntas nach bhfuil fíoraithe atá ann"; break;
		
		case 'IDS_WGT_POP_NO_ACCOUNTS_ADDED_ON_PS_SIGN_IN_AT_MY_ACCOUNTS_FIRST' : string = "Níor cuireadh cuntais le %s. Sínigh isteach ag Mo chuntais ar dtús"; break;

		case 'IDS_WGT_POP_UNABLE_TO_LOAD_MORE_COMMENTS' : string = "Ní féidir tuilleadh tráchtanna a lódáil"; break;
		
		case 'IDS_WGT_POP_CAPTCHA_NOT_SUPPORTED' : string = "Níl tacú ann do CAPTCHA"; break;
		
		default :
			string="Undefined IDS"; 
			break;
	}
	return string;
}
�����DCB:        
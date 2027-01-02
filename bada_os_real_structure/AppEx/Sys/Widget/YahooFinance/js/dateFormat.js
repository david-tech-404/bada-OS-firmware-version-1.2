/**
 * 날짜 포멧 파싱
 *
 * 1. MCC 값이 310, 311, 312, 313, 314, 315, 316, 890 인 경우	MM/DD/YYYY hh:mm AM (12시간)
 * 2. MCC 값이 그 외 번호인 경우									DD/MM/YYYY hh:mm AM (12시간)
 * 3. MCC 값 확인이 안 되는 경우 && 	MCC 값이 460 인 경우    		YYYY/MM/DD hh:mm AM (12시간)
 */

function dateFormat(){
	this.mcc;
	this.getMcc();
	this.barType = "-";
}

/*
 * mcc 호출
 */
dateFormat.prototype.getMcc = function(){

	try{
		var mccMnc = widget.sysInfo.SIM.getMccMnc();
		this.mcc = mccMnc.substr(0,3);
	}catch(e){
		this.mcc = "";
	}

}

/*
 * 날짜 포멧 파싱
 */
dateFormat.prototype.getDateFormat = function(date, time, text, type){

	if(!date){return "";}

	var year, month, day;

	//현재날짜에 대해
	if(type == "now"){

		year 		= date.getFullYear();
		month 	= this.getDateCheck(date.getMonth() + 1);
		day		= this.getDateCheck(date.getDate());

	//날짜 받아와서 파싱할때
	} else {

		var dateArr = new Array();
		var tomonth = new Array("Jan","Feb","Mar","Apr","May","June","July", "Aug","Sept","Oct","Nov","Dec");
		dateArr = date.split("/");
		var year, tmpMonth;

		//년이 있을때 없을때
		if(dateArr[0].length == 4 ){

			tmpMonth = dateArr[1];

			year 		= dateArr[0];
			month 	= this.getDateCheck(Number(month));
			day		= this.getDateCheck(Number(dateArr[2]));

		} else {
			year 		= "";
			tmpMonth = dateArr[0];
			day		= this.getDateCheck(Number(dateArr[1]));
		}

			//영어로 넘어올때 숫자로 변경
			for(var i = 0; i < tomonth.length; i++){
				if(tmpMonth == tomonth[i]){
					tmpMonth = i+1;
					break;
				}
			}

			month 	= this.getDateCheck(Number(tmpMonth));
			day		= this.getDateCheck(Number(day));

	}


	return this.getParseDate(year, month, day, time, text);
}

/*
 * 현재 날짜 호출
 */
dateFormat.prototype.getNowDate= function(){

	var date = new Date();
	return this.getDateFormat(date, "", "",  "now");

}

/*
 * 현재 시간 호출
 */
dateFormat.prototype.getNowTime= function(){

	var date = new Date();
	var tmpFun, tmpHour, tmpApm;


	tmpFun = this.getApm(date.getHours());
	tmpHour = tmpFun.hour;
	tmpApm = tmpFun.apm;

	return  this.getDateCheck(tmpHour) + ":" +  this.getDateCheck(date.getMinutes()) + tmpApm;

}

/*
 * 현재 시간 호출
 */
dateFormat.prototype.getNowTimeSec= function(){

	var date = new Date();
	var tmpFun, tmpHour, tmpApm;

	tmpFun = this.getApm(date.getHours());
	tmpHour = tmpFun.hour;
	tmpApm = tmpFun.apm;

	return  this.getDateCheck(tmpHour) + ":" +  this.getDateCheck(date.getMinutes()) + ":" +  this.getDateCheck(date.getSeconds()) + tmpApm;

}

/*
 * 현재 날짜 + 시간 호출
 */
dateFormat.prototype.getNowDateTime= function(text){

	var date = new Date();
	return this.getDateFormat(date, this.getNowTime(), text, "now");

}


/*
 * 현재 날짜 + 시간 + 초 호출
 */
dateFormat.prototype.getNowDateTimeSec= function(text){

	var date = new Date();
	return this.getDateFormat(date, this.getNowTimeSec(), text, "now");

}

/*
 * mcc에 맞게 날짜 포멧
 */
dateFormat.prototype.getParseDate= function(year, month, day , time, text){

	var result, tmpBar, tmpText, tmpTime = "", tmpFun, tmpApm;
    var times = new Array();

	tmpBar = (!year)? "":this.barType;
	if(time.indexOf(this.getAmpmMsg("AM")) > -1 || time.indexOf(this.getAmpmMsg("PM")) > -1 ){
		tmpTime = (time)? " "+time : "";
	} else{
		if(time){
			times = time.split(":");
			tmpFun = this.getApm(times[0]);
			tmpTime = " " + this.getDateCheck(tmpFun.hour) + ":" + this.getDateCheck(times[1]) + tmpFun.apm;

		}
	}

	tmpText = (text) ?  text : "";

	//MCC 값 확인이 안 되는 경우 & MCC 값이 460 인 경우  YYYY/MM/DD
	if(this.mcc == "" || this.mcc == 460) {
		result = year +tmpBar + month + this.barType + day + tmpText + tmpTime;
		
	//MCC 값이 310, 311, 312, 313, 314, 315, 316, 890 인 경우  MM/DD/YYYY
	} else if(this.mcc == 890 || (this.mcc >= 310 &&  this.mcc <= 316)) {
		result = month + this.barType + day +tmpBar + year + tmpText + tmpTime;
		
	// MCC 값이 그 외 번호인 경우    DD/MM/YYYY
	} else {
		result = day + this.barType  + month + tmpBar + year + tmpText + tmpTime;
	}

	return result;
}

/*
 *날짜 2자리로 만들기
 */
dateFormat.prototype.getDateCheck= function(val){

		if(Number(val) < 10){ val = "0" + Number(val);}

		return val
}

/*
 *apm 얻어오기
 */
dateFormat.prototype.getApm= function(hour){
	var tmpHour, tmpApm;

		if(hour ==  12){
			//tmpApm = " PM";
			tmpApm = " " + this.getAmpmMsg("PM");
			tmpHour = hour;
		} else if(hour >  12){
			//tmpApm = " PM";
			tmpApm = " " + this.getAmpmMsg("PM");
			tmpHour = hour - 12;
		} else {
			//tmpApm = " AM";
			tmpApm = " " + this.getAmpmMsg("AM");
			tmpHour = hour;
		}

		return {"hour":tmpHour, "apm":tmpApm};
}

/**
 * 다국어 메세지 처리
 * 
 * @param mesId 메세지 키
 * @return 번역 메세지
 */
dateFormat.prototype.getAmpmMsg = function( msgId ) {
	switch( getLanguage() ) {

		case "af":
			switch(msgId){
				case "AM":                  return "VM";
				case "PM":                  return "NM";
				default:                    return msgId;
			}
		break;
		
		case "ar":
			switch(msgId){
				case "AM":                  return "م";
				case "PM":                  return "ص";
				default:                    return msgId;
			}
		break;
		
		case "hy":
			switch(msgId){
				case "AM":                  return "ԿԱ";
				case "PM":                  return "ԿՀ";
				default:                    return msgId;
			}
		break;
		
		case "zh-HK":
			switch(msgId){
				case "AM":                  return "上午";
				case "PM":                  return "下午";
				default:                    return msgId;
			}
		break;
		
		case "cs":
			switch(msgId){
				case "AM":                  return "dop.";
				case "PM":                  return "odp.";
				default:                    return msgId;
			}
		break;
		
		case "et":
			switch(msgId){
				case "AM":                  return "EL";
				case "PM":                  return "PL";
				default:                    return msgId;
			}
		break;
		
		case "fa":
			switch(msgId){
				case "AM":                  return "ب.ظ";
				case "PM":                  return "ق.ظ";
				default:                    return msgId;
			}
		break;
		
		case "fi":
			switch(msgId){
				case "AM":                  return "AP";
				case "PM":                  return "IP";
				default:                    return msgId;
			}
		break;
		
		case "el":
			switch(msgId){
				case "AM":                  return "ΠΜ";
				case "PM":                  return "ΜΜ";
				default:                    return msgId;
			}
		break;
		
		case "ha":
			switch(msgId){
				case "AM":                  return "Safe";
				case "PM":                  return "Dare";
				default:                    return msgId;
			}
		break;
		
		case "hu":
			switch(msgId){
				case "AM":                  return "de.";
				case "PM":                  return "du.";
				default:                    return msgId;
			}
		break;
		
		case "is":
			switch(msgId){
				case "AM":                  return "f.h.";
				case "PM":                  return "eh";
				default:                    return msgId;
			}
		break;
		
		case "ig":
			switch(msgId){
				case "AM":                  return "AM (Ụtụtụ)";
				case "PM":                  return "PM (Abalọ)";
				default:                    return msgId;
			}
		break;
		
		case "ira":
			switch(msgId){
				case "AM":                  return "بعد از ظهر";
				case "PM":                  return "قبل از ظهر";
				default:                    return msgId;
			}
		break;
		
		case "ga":
			switch(msgId){
				case "AM":                  return "R.N.";
				case "PM":                  return "I.N.";
				default:                    return msgId;
			}
		break;
		
		case "kk":
			switch(msgId){
				case "AM":                  return "Тс.д";
				case "PM":                  return "Тс.к";
				default:                    return msgId;
			}
		break;
		
		case "kr":
			switch(msgId){
				case "AM":                  return "오전";
				case "PM":                  return "오후";
				default:                    return msgId;
			}
		break;

// 2010.07.09 SDS 임여진씨 확인으로 lt 언어는 AM/PM 유지
//		case "lt":
//			switch(msgId){
//				case "AM":                  return "Iki pietų";
//				case "PM":                  return "Po pietų";
//				default:                    return msgId;
//			}
//		break;
		
		case "ms":
			switch(msgId){
				case "AM":                  return "PG";
				case "PM":                  return "PTG";
				default:                    return msgId;
			}
		break;
		
		case "sk":
			switch(msgId){
				case "AM":                  return "dop.";
				case "PM":                  return "odp.";
				default:                    return msgId;
			}
		break;
		
		case "sw":
			switch(msgId){
				case "AM":                  return "Asubuhi";
				case "PM":                  return "Jioni";
				default:                    return msgId;
			}
		break;
		
		case "sv":
			switch(msgId){
				case "AM":                  return "FM";
				case "PM":                  return "EM";
				default:                    return msgId;
			}
		break;
		
		case "yo":
			switch(msgId){
				case "AM":                  return "AM (OWURỌ)";
				case "PM":                  return "PM (ỌŞAN)";
				default:                    return msgId;
			}
		break;
		
		
		
		default:
			switch(msgId){				
				case "AM":                  return "AM";
				case "PM":                  return "PM";
				default:                    return msgId;
			}
		break;
		
	}
}

var dFormat = new dateFormat();��������������DCB:   L8     
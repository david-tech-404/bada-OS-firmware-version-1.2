/**
 * 날짜 포멧 파싱
 *
 * 1. MCC 값이 310, 311, 312, 313, 314, 315, 316, 890 인 경우	MM-DD-YYYY hh:mm AM (12시간)
 * 2. MCC 값이 그 외 번호인 경우									DD-MM-YYYY hh:mm AM (12시간)
 * 3. MCC 값 확인이 안 되는 경우									YYYY-MM-DD hh:mm AM (12시간)
 */

function dateFormat(){
	this.mcc;
	this.getMcc();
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
		var tomonth = new Array("Jan.","Feb.","Mar.","Apr.","May","June.","July.", "Aug.","Sept.","Oct.","Nov.","Dec.");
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

	tmpBar = (!year)? "":"-";

	if(time.indexOf("AM") > -1 || time.indexOf("PM") > -1 ){
		tmpTime = (time)? " "+time : "";
	} else{
		if(time){
			times = time.split(":");
			tmpFun = this.getApm(times[0]);
			tmpTime = " " + this.getDateCheck(tmpFun.hour) + ":" + times[1] + tmpFun.apm;
			if(lang == "ko"){
				tmpTime = tmpFun.apm + " " + this.getDateCheck(tmpFun.hour) + ":" + times[1]; 
			}
		}
	}

	tmpText = (text) ?  text : "";
/*
	if(this.mcc == "")
		result = year +tmpBar + month + "-" + day + tmpText + tmpTime;
	else if(this.mcc >= 310 &&  this.mcc <= 316 || this.mcc == 890)
		result = month + "-" + day +tmpBar + year + tmpText + tmpTime;
	else
		result = day +"-"  + month + tmpBar + year + tmpText + tmpTime;
*/
	var tomonth = new Array(GetMessage("Jan."),GetMessage("Feb."),GetMessage("Mar."),GetMessage("Apr."),GetMessage("May"),GetMessage("Jun."),GetMessage("Jul."),GetMessage("Aug."),GetMessage("Sep."),GetMessage("Oct."),GetMessage("Nov."),GetMessage("Dec."));
	result = tmpTime + ", " + day + " " + tomonth[Number(month)-1]; 
	
	if(lang == "ko"){
		result = year+"년, "+tomonth[Number(month)-1] + day + "일" + ", " +tmpTime 
	}
	
	return result;
}

/*
 *날짜 2자리로 만들기
 */
dateFormat.prototype.getDateCheck= function(val){

		if(val < 10){ val = "0" + val;}

		return val
}

/*
 *apm 얻어오기
 */
dateFormat.prototype.getApm= function(hour){

	var tmpHour, tmpApm;

		if(hour >=  12){
			tmpApm = GetMessage("pm");
			if(hour == 12){
				tmpHour = hour;
			}else{
				tmpHour = hour - 12;
			}
		} else {
			tmpApm = GetMessage("am");
			tmpHour = hour;
		}

		return {"hour":tmpHour, "apm":tmpApm};
}

var dFormat = new dateFormat();
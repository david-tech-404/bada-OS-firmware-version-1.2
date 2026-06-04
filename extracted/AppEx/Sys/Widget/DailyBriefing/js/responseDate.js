/*
 * Test Data
 * Web Test 에서 보여지는 DATA
 */

function Data(id,description, summary, startTime, endTime, location, recurrence){

	if(id != null) this.id = id;
	else this.id = "";
	
	if(description != null) this.description = description;
	else this.description = "";
	
	if(summary != null) this.summary = summary;
	else this.summary = "";
	
	if(startTime != null) this.startTime = startTime;
	else this.startTime = new Date();
	
	if(endTime != null) this.endTime = endTime;
	else this.endTime = new Date();
	
	if(location != null) this.location = location;
	else this.location = "";
	
	if(recurrence != null) this.recurrence = recurrence;
	else this.recurrence = "";
	
}

function tempData(st, et){

	var current = new Date();
	var yea = current.getFullYear();
	var mon = current.getMonth();
	var dat = current.getDate();
	
	var arrResponse = new Array();
	//PM DATA
	arrResponse.push(new Data("PM001", "abcdefgHIJKlmmopQrstuvwxYZ", "abcdefgHIJKlmmopQrstuvwxYZ", new Date(yea,mon,dat,23,50), new Date(yea,mon,dat,24,11), "seoul", ""));
	arrResponse.push(new Data("PM002", "Mom's Birth day", "Mom's Birth day", new Date(yea,mon,dat-1,23,50), new Date(yea,mon,dat,2,50), "seoul", ""));
	arrResponse.push(new Data("PM003", "Meeting", "Meeting", new Date(yea,mon,dat,11, 58), new Date(yea,mon,dat,12,9), "seoul", ""));
	arrResponse.push(new Data("PM004", "Jane's Wedding", "Jane's Wedding", new Date(yea,mon,dat,22,00), new Date(yea,mon,dat,23,41), "seoul", ""));
	arrResponse.push(new Data("PM005", "Meeting", "Meeting", new Date(yea,mon,dat,17, 15), new Date(yea,mon,dat,17,30), "seoul", ""));
	arrResponse.push(new Data("PM006", "SpecialMeeting", "SpecialMeeting", new Date(yea,mon,dat,17, 50), new Date(yea,mon,dat,19,30), "seoul", ""));
	arrResponse.push(new Data("PM007", "Have a nice day", "Have a nice day", new Date(yea,mon,dat,19, 20), new Date(yea,mon,dat,19,50), "seoul", ""));
	arrResponse.push(new Data("PM008", "WorldCup on TV", "WorldCup on TV", new Date(yea,mon,dat,16, 10), new Date(yea,mon,dat,17,10), "seoul", ""));
	arrResponse.push(new Data("PM009", "Party~", "Party~", new Date(yea,mon,dat,20, 10), new Date(yea,mon,dat,22,10), "seoul", ""));
	arrResponse.push(new Data("PM010", "Have a nice day", "Have a nice day", new Date(yea,mon,dat,22,30), new Date(yea,mon,dat,23,00), "seoul", ""));
	arrResponse.push(new Data("PM011", "WorldCup on TV", "WorldCup on TV", new Date(yea,mon,dat,23,00), new Date(yea,mon,dat,23,50), "seoul", ""));
	arrResponse.push(new Data("PM012", "WorldCup on TV2", "WorldCup on TV2", new Date(yea,mon,dat,23,10), new Date(yea,mon,dat,23,30), "seoul", ""));
	
	//AM DATA
	arrResponse.push(new Data("AM001", "mother's Birthday", "mother's Birthday", new Date(yea,mon,dat,1,00), new Date(yea,mon,dat,1,30), "seoul", ""));
	arrResponse.push(new Data("AM002", "mother's birthday", "mother's birthday", new Date(yea,mon,dat,2,20), new Date(yea,mon,dat,2,50), "seoul", ""));
	arrResponse.push(new Data("AM003", "Meeting", "Meeting", new Date(yea,mon,dat,2,30), new Date(yea,mon,dat,3,40), "seoul", ""));
	arrResponse.push(new Data("AM004", "Jane's Wedding", "Jane's Wedding", new Date(yea,mon,dat,2,0), new Date(yea,mon,dat,3,0), "seoul", ""));
	arrResponse.push(new Data("AM005", "Meeting", "Meeting", new Date(yea,mon,dat,3,5), new Date(yea,mon,dat,3,30), "seoul", ""));
	arrResponse.push(new Data("AM006", "SpecialMeeting", "SpecialMeeting", new Date(yea,mon,dat,3,30), new Date(yea,mon,dat,3,40), "seoul", ""));
	arrResponse.push(new Data("AM007", "Have a nice day", "Have a nice day", new Date(yea,mon,dat,7,20), new Date(yea,mon,dat,8,50), "seoul", ""));
	arrResponse.push(new Data("AM008", "WorldCup on TV", "WorldCup on TV", new Date(yea,mon,dat,8,10), new Date(yea,mon,dat,9,30), "seoul", ""));
	arrResponse.push(new Data("AM009", "Party~~Yayaya", "Party~~Yayaya", new Date(yea,mon,dat,10,30), new Date(yea,mon,dat,11,0), "seoul", ""));
	
	//AM DATA
	arrResponse.push(new Data("TOAM001", "motherBirthday", "Meeting", new Date(yea,mon,dat+1,2,00), new Date(yea,mon,dat+1,2,30), "seoul", ""));
	arrResponse.push(new Data("TOAM002", "mother's birthday", "Meeting", new Date(yea,mon,dat+1,0,10), new Date(yea,mon,dat+1,2,50), "seoul", ""));
	arrResponse.push(new Data("TOAM003", "Meeting", "Meeting", new Date(yea,mon,dat+1,2,30), new Date(yea,mon,dat+1,3,40), "seoul", ""));
	arrResponse.push(new Data("TOAM004", "Jane's Wedding", "Meeting", new Date(yea,mon,dat+1,2,0), new Date(yea,mon,dat+1,3,0), "seoul", ""));
	arrResponse.push(new Data("TOAM005", "Meeting", "Meeting", new Date(yea,mon,dat+1,5,5), new Date(yea,mon,dat+1,5,30), "seoul", ""));
	arrResponse.push(new Data("TOAM006", "SpecialMeeting", "Meeting", new Date(yea,mon,dat+1,5,30), new Date(yea,mon,dat+1,5,40), "seoul", ""));
	arrResponse.push(new Data("TOAM007", "Have a nice day", "Meeting", new Date(yea,mon,dat+1,5,20), new Date(yea,mon,dat+1,7,50), "seoul", ""));
	arrResponse.push(new Data("TOAM008", "WorldCup on TV", "Meeting", new Date(yea,mon,dat+1,8,10), new Date(yea,mon,dat+1,9,30), "seoul", ""));
	arrResponse.push(new Data("TOAM009", "Party~~Yayaya", "Meeting", new Date(yea,mon,dat+1,10,30), new Date(yea,mon,dat+1,12,50), "seoul", ""));
	
	var resultArr = new Array();
	var stTime = new Date(st).getTime();
	var etTime = new Date(et).getTime();
	for(var i=0;i<arrResponse.length;i++){
		var startTime = arrResponse[i].startTime.getTime();
		var endTime = arrResponse[i].endTime.getTime();
		if( stTime <= startTime && etTime >= endTime ){
			resultArr.push(new Data(arrResponse[i].id,arrResponse[i].description,arrResponse[i].summary,new Date(startTime), new Date(endTime),arrResponse[i].location,arrResponse[i].recurrence));
		}
	}

	return resultArr;
}
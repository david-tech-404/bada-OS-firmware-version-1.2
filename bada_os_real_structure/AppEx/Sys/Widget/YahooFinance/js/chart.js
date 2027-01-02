var ChartData = new Object();


ChartData.symbol = "";
ChartData.range = "1d";
ChartData.update = false;

var Chart = {
	
	init : function(){

		if(procXmlNode.isNull(ChartData.symbol)){
			return;
		}
		
		// set btn
		Chart.setRangeBtn();
		Chart.viewChartMode();

		var saveXml = getPreferenceForKey("chart"+ChartData.symbol);

		var saveChart;
		
		saveXml = getTextToXmlDOM(saveXml);

		saveChart = saveXml.getElementsByTagName("detailbasestock" + ChartData.range);
		
		if ( !saveChart || saveChart == "" ) {
		     Chart.clearChart();
		}

		if(saveChart.length > 0 && !ChartData.update){

		    if(Chart.chekBrowser()){
		    	Chart.renderStickChart(saveChart[0]);
			}else{
		     	Chart.display(saveChart[0]);
			}
			return;
		}
		
		// set parameter
		var baseUrl = baseParam["common"];
		baseUrl += "<query id='0' timestamp='"+ Math.floor( (new Date()).getTime() / 1000 ) + "' type='getchart'>";				   
		var paramSymbol = "<symbol>" + ChartData.symbol + "</symbol><range>"+ChartData.range+"</range>";			   
		var endUrl = "</query></request>";
		
		var param = baseUrl + paramSymbol + endUrl;

		getXMLHTTPRequestPost(url, Chart.callBack, param);

		
	},
	
	setRangeBtn : function(){
		
		var ulObj = document.getElementById("detailTab");
		var liObj = ulObj.getElementsByTagName("li");
		
		var name;

		for(var i=0;i<liObj.length;i++){
			
			name = liObj[i].getAttribute("name");

			// 선택 버튼 class 변경
			if(name == ChartData.range){
				liObj[i].className = "on";
			}else{
				liObj[i].className = "";
				liObj[i].setAttribute("onclick","changeRange('"+name+"')");	
			}
		}
	},
	
	callBack : function(result){

		var headerXml = "<chartlist>";
		var footerXml = "</chartlist>";
		var tmpXml;
		var saveXml;
		
		try{
			
			var docXml = result.xmldom;
			
			var _tmpXml = "";
			var dayMin = Number.MAX_VALUE;
			var dayMax = Number.MIN_VALUE;

			tmpXml = "<detailbasestock" + ChartData.range + ">";
			
			tmpXml += "<reference-meta>";
			tmpXml += "<type></type>";
			tmpXml += "<min></min>";
			tmpXml += "</reference-meta>";
			
			_tmpXml = docXml.getElementsByTagName("point");

			for(var i=0; i < _tmpXml.length; i++){
				
				if(dayMin > Number(_tmpXml.item(i).getAttribute( "close" ))){
					
					dayMin = Number(_tmpXml.item(i).getAttribute( "close" ));
				}
				
				if(dayMax < Number(_tmpXml.item(i).getAttribute( "close" ))){
					dayMax = Number(_tmpXml.item(i).getAttribute( "close" ));
				}
				
				tmpXml += '<p ref="' + _tmpXml.item(i).getAttribute( "timestamp" ) + '">';
				tmpXml += '<v>' + _tmpXml.item(i).getAttribute( "close" );
				tmpXml += '</v>';
				tmpXml += '<v>' + _tmpXml.item(i).getAttribute( "volume" );
				tmpXml += '</v>';
				tmpXml += '</p>';
			}

			tmpXml += "<values>";
			tmpXml += "<min>" + dayMin;
			tmpXml += "</min>";
			tmpXml += "<max>" + dayMax;
			tmpXml += "</max>";
			tmpXml += "</values>";
			
			tmpXml += "</detailbasestock" + ChartData.range + ">";
			
		}catch(e){
			
			tmpXml = "<detailbasestock" + ChartData.range + ">";
			tmpXml += "No Data";
			tmpXml += "</detailbasestock" + ChartData.range + ">";
		}

		if(procXmlNode.isNull(getPreferenceForKey("chart"+ChartData.symbol))){
			
			saveXml = headerXml + tmpXml + footerXml;
		}else{
			
			saveXml = getPreferenceForKey("chart"+ChartData.symbol);

			// update , 기존 데이터 삭제
			if(ChartData.update){
				
				var saveDom = getTextToXmlDOM(saveXml);
				
				var saveChart = saveDom.getElementsByTagName("detailbasestock" + ChartData.range);
				
				if(saveChart.length > 0){
					
					saveChart = saveChart[0];
				
					saveChart.parentNode.removeChild(saveChart);
				
					saveXml = DomTools.getXmlText(saveDom);
					
				}
			}	
				
			saveXml = saveXml.replace(footerXml,"");
			saveXml = saveXml + tmpXml + footerXml;
			
		}

		//setPreferenceForKey(saveXml,"chart"+ChartData.symbol); //v0.4 modify
		
		if ( Chart.chekBrowser()){
			Chart.renderStickChart(getTextToXmlDOM(tmpXml));
		}else{
			Chart.display(getTextToXmlDOM(tmpXml));
		}
		
		ChartData.update = false;
		
	},
	
	viewNoChartMode : function () {
	    
	    Chart.clearChart();
        document.getElementById("chartGraph").innerHTML = "";
		document.getElementById("chartView").style.display = "none";
		document.getElementById("noChartView").style.display = "block";
		document.getElementById("noChartText").innerHTML = GetMessage("nochart");
	    
	},
	
	viewChartMode : function () {
	    
	    Chart.clearChart();
		document.getElementById("chartView").style.display = "block";
		document.getElementById("noChartView").style.display = "none";
	    
	},
	
	display : function(docTxt){
	
		Chart.clearChart();
		try{
			
			var chartDOM = docTxt;
			var chartPoints = chartDOM.getElementsByTagName("p");
			
			var graphObj = document.getElementById("chartGraph");

			var html = "";
			var chartLeftMargin = 0;
			
			// 거래가 표시(세로축)
			var costObj = document.getElementById("chartStanCost");
			
			// 나타낼 갯수
			var costCount = 3;
			
			var closeMin = Number(getXmlData(chartDOM,"min",1));
			var closeMax = Number(getXmlData(chartDOM,"max"));

			if(chartPoints.length < 1 || closeMin == closeMax){
				
				Chart.viewNoChartMode();
				hideRefreshWithDelay(600);
				
				return;
			}

			var costInterval = Number(closeMax - closeMin)/costCount;

			var tmpCost = 0;
			
			var labelPrecision;
			
			for(var i=costCount; i>0; i--){
				
				tmpCost = costInterval * i;
				tmpCost += closeMin;
				
				//labelPrecision = toPriceFixVal(Number(tmpCost));
				
				//tmpCost = Number(tmpCost).toFixed(labelPrecision);
				
				tmpCost = formatNumber(tmpCost);
				
				if(Number(tmpCost) > 999){
					
					tmpCost = getVolumeCharacterFlag(tmpCost)
				}
				
				html += "<p>"+tmpCost+"</p>";
				
			}
			
			costObj.innerHTML = html;
			
			// 그래프 생성
			
			var chartCanvas;
			
			var chartWidth = 350;
			var chartHeight = 86;
			
			//canvas create
			chartCanvas = document.createElement("canvas");
			chartCanvas.style.position = "absolute";
			chartCanvas.style.top = "0px";
			chartCanvas.style.left = "0px";
			
			chartCanvas.width = chartWidth;
			chartCanvas.height = chartHeight;
			
			graphObj.appendChild(chartCanvas);
			
			var ctx = chartCanvas.getContext("2d");
			
			ctx.globalCompositeOperation = "source-over";
		
			ctx.strokeStyle = "rgba( 111, 111, 111, 1.0 )";
			ctx.lineWidth = 2;
			
			var yLabelVOffsetStep = chartHeight / (costCount+1);			
			
			// 그래프를 그린다
			var activityRange = closeMax - closeMin;
			var yMultiplier = chartCanvas.height / activityRange;

			var points = [];
			var point = [];
			
			var x = 0;
			var xInc = (chartWidth - 3) / ( chartPoints.length - 1 );

			var timeData;
			var pixData,afterData;
			
			var chartTimeObj = document.getElementById("chartTime");
			var chartTimeChild,chartTimeData,offSet;
			
			// 차트 데이타 추출 및 시간 표기

			for(var i=0; i<chartPoints.length; i++){
				
				var yValue = chartHeight - ( ( chartPoints.item(i).firstChild.firstChild.data - closeMin ) * yMultiplier );

				point = [];
				point.x = x;
				point.y = yValue;
				points.push( point );

				timeData = new Date( eval(chartPoints.item( i ).getAttribute( "ref" ) * 1000 ));

				if(i == 0){

					afterData = Chart.getNextTime(timeData);

				}else{

					if(timeData >= afterData){
						
						afterData = Chart.getNextTime(timeData);
						
						pixData = Chart.getPixTime(timeData);

						// 글자 크기에 따른 이동
						if(Number(pixData) > 10){
							
							offSet = 0-7+x;

							if(offSet >= chartWidth){
								
								offSet = chartWidth;
							}							
						}else{
							
							offSet = 0-3+x;
							
							if(offSet >= chartWidth){
								
								offSet = chartWidth;
							}				
							
						}
												
						chartTimeChild = document.createElement("div");
						chartTimeChild.style.position = "absolute";
						chartTimeChild.style.top = "0px";
						chartTimeChild.style.left = offSet+"px";
						chartTimeData = document.createTextNode(pixData);
						chartTimeChild.appendChild(chartTimeData);
						chartTimeObj.appendChild(chartTimeChild);
					}
					
				}
				
				x += xInc;
			}

			ctx.beginPath( );			
			ctx.globalCompositeOperation = "source-over";
		
			ctx.lineWidth = 3;
			ctx.lineCap = "round";
			ctx.lineJoin = "round";
	
			ctx.save( );
			
			ctx.beginPath( );
			ctx.moveTo( points[0].x, points[0].y );

			for(var i=1; i<points.length; i++){
				
				ctx.lineTo( points[i].x, points[i].y );
			}
			
			ctx.strokeStyle = "rgba( 39,171,214, 1.0 )";
			ctx.stroke( );
			
			// Generate the volume			
			var volumHeight = 42;//볼륨의 최대 높이  
			var volumeach = 0;//볼륨의 세로폭
			var stickWidth = 0;//볼륨 막대의 가로폭
			var stick = 0; //볼륨의 가로폭 임시
			var remainder = 0; //나머지 값
			var pointSection = 1;//나머지 값
			var stickBlank = 1;//볼륨사이의 간격
			
			//chartWidth = chartWidth - 3;
			chartWidth = 174;
			
			if(Math.floor(chartWidth/2) <= chartPoints.length){
				
				volumeach = Math.floor(chartWidth/2);
				stickWidth = 2;
				stick = chartPoints.length / volumeach;  
				remainder = chartPoints.length % volumeach; 
				pointSection = Number(Math.floor(stick));
			}else{
				
				volumeach = chartPoints.length;
				stickWidth = 2;
				stickBlank = (chartWidth / volumeach) - 1;
			}		
					
			var avrStick = [];
			var _temps = 0;
			
			for(var i=0; i < volumeach ; i++){
				
				var avr = 0;
				var yValue = 0;
				var lot = pointSection +1;
				
				if(remainder > i){
					lot += 1;
				}
				
				for(var x=1; x < lot ; x++){
					
					avr += Number(chartPoints.item(_temps).lastChild.firstChild.data);
					_temps ++;
				}
				
				yValue = (avr / (lot - 1));
				avrSticks = [];
				avrSticks.y = yValue;
				avrStick.push(avrSticks);
			}
			
			var avrVolmax = Number.MIN_VALUE;
			var avrVolmin = Number.MAX_VALUE;

			for(var i=0; i < avrStick.length ; i++){
				
				var y = avrStick[i].y;
				
				if(avrVolmax < y){
					avrVolmax = y;
				}
	
				if(y > 0 && avrVolmin > y){
					
					avrVolmin = y;
				}				
			}
						
			var volumRange = avrVolmax / volumHeight;
		    var volumY = [];
		  
			//볼륨의 세로값 저장
			for(var i = 0; i < avrStick.length; i++ ){
				
				var yValue = avrStick[i].y / volumRange;
				volHeight = [];
				volHeight.y = yValue;
				volumY.push(volHeight);
			}
			
			//볼륨을 그린다.
			for(var i=0; i < volumY.length;i++){
				var stickChart = document.createElement('div');
				stickChart.style.width = stickWidth+"px";
				stickChart.style.height = volumY[i].y+"px";
				
				stickChart.style.backgroundColor = "rgb( 39,171,214 )";
				stickChart.style.position = 'absolute';
				
				//var leftPO = i*(stickWidth+stickBlank)+chartLeftMargin;
				var leftPO = i*(stickWidth + stickBlank - 1) * 2 + 93;
				
				stickChart.style.left = leftPO+"px";
				stickChart.style.bottom = "0px";
				document.getElementById("chartVolume").appendChild(stickChart);
			}
			
		}catch(e){
			
			hideRefreshWithDelay(600);
			
		}
		
		hideRefreshWithDelay(600);
		
	},
	
	//막대 차트 
	renderStickChart : function(docTxt){
		
		Chart.clearChart();
		try{
			
			var chartDOM = docTxt;
			var chartPoints = chartDOM.getElementsByTagName("p");
			
			var graphObj = document.getElementById("chartGraph");						

			var html = "";
			var chartLeftMargin = 93;
			
			// 거래가 표시(세로축)
			var costObj = document.getElementById("chartStanCost");
			
			// 나타낼 갯수
			var costCount = 3;
			
			var closeMin = Number(getXmlData(chartDOM,"min",1));
			var closeMax = Number(getXmlData(chartDOM,"max"));
			
			if(chartPoints.length < 1 || closeMin == closeMax){
			    
				Chart.viewNoChartMode();
				hideRefreshWithDelay(600);
				return;
			}
			
			var costInterval = Number(closeMax - closeMin)/costCount;
			var tmpCost = 0;
			
			var labelPrecision;
			
			for(var i=costCount; i>0; i--){
				
				tmpCost = costInterval * i;
				tmpCost += closeMin;
				
				//labelPrecision = toPriceFixVal(Number(tmpCost));
				
				//tmpCost = Number(tmpCost).toFixed(labelPrecision);
				
				tmpCost = formatNumber(tmpCost);
				
				if(Number(tmpCost) > 999){
					
					tmpCost = getVolumeCharacterFlag(tmpCost)
				}
				
				html += "<p>"+tmpCost+"</p>";
				
			}
			
			costObj.innerHTML = html;
			
			// 거래 시간 표시
			
			// 그래프 생성
			var stickChartEach = 350; // 막대의 갯수
            var stickChartHeight = 86; // 막대 그래프 캔버스 높이
			var chartWidth = stickChartEach;
			var chartHeight = stickChartHeight;
			
			var yLabelVOffsetStep = chartHeight / (costCount+1);
			
			// 그래프를 그린다
			var activityRange = closeMax - closeMin;
			
			var yMultiplier = chartHeight / activityRange;
			
			var points = [];
			var point = [];
			
			var x = 0;
			var xInc = (chartWidth - 3) / ( chartPoints.length - 1 );
			
			var timeData;
			var pixData,afterData;
			
			var chartTimeObj = document.getElementById("chartTime");
			var chartTimeChild,chartTimeData,offSet;
			
			// 차트 데이타 추출 및 시간 표기
			
			for(var i=0; i<chartPoints.length; i++){
				
				var yValue = stickChartHeight - ( ( chartPoints.item(i).firstChild.firstChild.data - closeMin ) * yMultiplier );

				point = [];
				point.x = x;
				point.y = yValue;
				points.push( point );
				
				timeData = new Date( eval(chartPoints.item( i ).getAttribute( "ref" ) * 1000 ));
				
				if(i == 0){
										
					afterData = Chart.getNextTime(timeData);
				
				}else{
					
					if(timeData >= afterData){
						
						afterData = Chart.getNextTime(timeData);
						
						pixData = Chart.getPixTime(timeData);	
							
						// 글자 크기에 따른 이동
						if(Number(pixData) > 10){
							
							offSet = 0-7+x;
								
							if(offSet >= 345){
								
								offSet = 345;
							}							
						}else{
							
							offSet = 0-3+x;
							
							if(offSet >= 350){
								
								offSet = 350;
							}				
							
						}
												
						chartTimeChild = document.createElement("div");
						chartTimeChild.style.position = "absolute";
						chartTimeChild.style.top = "0px";
						chartTimeChild.style.left = offSet+"px";
						chartTimeData = document.createTextNode(pixData);	
						chartTimeChild.appendChild(chartTimeData);
						chartTimeObj.appendChild(chartTimeChild);
						
					}
					
				}
				
				x += xInc;
			}
			
			
			// ===========================================================
            // stick chart start =========================================
            // ===========================================================
            // 			
			
			var stickChartWidth = 1;    // Chart 막대그래프 넓이
            var stickChartBlank = 0;    // Chart 막대그래프 사이 공백
            var stickLeft = 0;          // Chart 위치 때문에 왼쪽 기본 공백
            var stickBottom = 0;      // Chart 위치 때문에 전체 막태(Top Point) 세로 위치 조정 값.
            var avrStickChart = [];
            
			var stickCharts = points.length / stickChartEach;
			var remainderValue = points.length % stickChartEach;    // 나머지값
			var pointSectionCnt = Number(Math.floor(stickCharts));  //합쳐야할 Price의 갯수
            var tempNums = 0;

			// price point 수가 실제 default stick 수 보다 작을 경우.
            // stickChartWidth 값을 변경.
			if(stickChartEach > points.length) {
                stickChartWidth = stickChartEach/points.length;
                stickChartEach = points.length;
            }
			
			for(var i=0; i < stickChartEach ; i++){
                var avr = 0;
                var lot = pointSectionCnt;
                if(remainderValue > 0 && remainderValue > i){
                    lot += 1;
                }
                for(var x=0; x < lot ; x++){
                    avr += Number(points[tempNums].y);
                    tempNums ++;
                }
                var yValue = (avr / lot);
                avrSticks = [];
                avrSticks.y = yValue;
                avrStickChart.push(avrSticks);
                avr = 0;
            }
            
            var avrStickChartMax = avrStickChart[0].y;
            var avrStickChartMin = avrStickChart[0].y;
			
			for(var i=0; i < avrStickChart.length ; i++){
                var y = avrStickChart[i].y;
                if(avrStickChartMax > y)
                    avrStickChartMax = avrStickChartMax;
                else
                    avrStickChartMax = y;
    
                if(avrStickChartMin > y)
                    avrStickChartMin = y;
                else
                    avrStickChartMin = avrStickChartMin;
            }
            
             var stickChartRange = avrStickChartMax / stickChartHeight;
            var stickChartY = [];
          
            for(var i = 0; i < avrStickChart.length; i++ ){
                var yValue = avrStickChart[i].y / stickChartRange;
                stickHeight = [];
                stickHeight.y = yValue;
                stickChartY.push(stickHeight);
            }
            
            // chart 전체 사이즈에 맞게 계산된 stickChartY 를 실제 div 로 write!
            // Design 부분 조정 시 아래 부분 수정...
            for(var i=0; i < stickChartY.length;i++){
                var stickChart = document.createElement('div');
                stickChart.style.width = stickChartWidth + "px";
                stickChart.style.height = (stickChartHeight - stickChartY[i].y) + "px";
                stickChart.style.backgroundColor = "rgb( 39,171,214 )";
                stickChart.style.position = 'absolute';
                
                var leftPO = i*(stickChartWidth+stickChartBlank) + stickLeft;
                stickChart.style.left = leftPO + "px";
                stickChart.style.bottom = stickBottom+"px";
                graphObj.appendChild(stickChart);
            }
			
			// ===========================================================
            // stick chart end ===========================================
            // ===========================================================
			
			
			// Generate the volume			
			var volumHeight = 42;//볼륨의 최대 높이  
			var volumeach = 0;//볼륨의 세로폭
			var stickWidth = 0;//볼륨 막대의 가로폭
			var stick = 0; //볼륨의 가로폭 임시
			var remainder = 0; //나머지 값
			var pointSection = 1;//나머지 값
			var stickBlank = 1;//볼륨사이의 간격
			
			//chartWidth = chartWidth - 3;
			chartWidth = 350;
			
			if(Math.floor(chartWidth/2) <= chartPoints.length){
				
				volumeach = Math.floor(chartWidth/2);
				stickWidth = 1;
				stick = chartPoints.length / volumeach;  
				remainder = chartPoints.length % volumeach; 
				pointSection = Number(Math.floor(stick));
			}else{
				
				volumeach = chartPoints.length;
				stickWidth = 1;
				stickBlank = (chartWidth / volumeach) - 1;
			}		
					
			var avrStick = [];
			var _temps = 0;
			
			for(var i=0; i < volumeach ; i++){
				
				var avr = 0;
				var yValue = 0;
				var lot = pointSection +1;
				
				if(remainder > i){
					lot += 1;
				}
				
				for(var x=1; x < lot ; x++){
					
					avr += Number(chartPoints.item(_temps).lastChild.firstChild.data);
					_temps ++;
				}
				
				yValue = (avr / (lot - 1));
				avrSticks = [];
				avrSticks.y = yValue;
				avrStick.push(avrSticks);
			}
			
			var avrVolmax = Number.MIN_VALUE;
			var avrVolmin = Number.MAX_VALUE;

			for(var i=0; i < avrStick.length ; i++){
				
				var y = avrStick[i].y;
				
				if(avrVolmax < y){
					avrVolmax = y;
				}
	
				if(y > 0 && avrVolmin > y){
					
					avrVolmin = y;
				}				
			}
						
			var volumRange = avrVolmax / volumHeight;
		    var volumY = [];
		  
			//볼륨의 세로값 저장
			for(var i = 0; i < avrStick.length; i++ ){
				
				var yValue = avrStick[i].y / volumRange;
				volHeight = [];
				volHeight.y = yValue;
				volumY.push(volHeight);
			}
			
			//볼륨을 그린다.
			for(var i=0; i < volumY.length;i++){
				var stickChart = document.createElement('div');
				stickChart.style.width = stickWidth+"px";
				stickChart.style.height = volumY[i].y+"px";
				
				stickChart.style.backgroundColor = "rgb( 39,171,214 )";
				stickChart.style.position = 'absolute';
				
				var leftPO = i*(stickWidth+stickBlank)+chartLeftMargin;
				//var leftPO = i*(stickWidth + stickBlank - 1) * 2 + 107;
				
				stickChart.style.left = leftPO+"px";
				stickChart.style.bottom = "0px";
				document.getElementById("chartVolume").appendChild(stickChart);
			}
			
		}catch(e){
			graphObj.innerHTML = "<div>"+GetMessage("nochart")+"</div>";
			
			hideRefreshWithDelay(600);
			
		}
		
		hideRefreshWithDelay(600);
	},
	
	
	clearChart : function(){
		
		var arrChartObj = new Array();
		
		arrChartObj.push(document.getElementById("chartStanCost")); 
		arrChartObj.push(document.getElementById("chartGraph"));
		arrChartObj.push(document.getElementById("chartTime"));
		arrChartObj.push(document.getElementById("chartVolume"));


		for(var i=0; i<arrChartObj.length;i++){
			
			while(arrChartObj[i].firstChild != null){
				arrChartObj[i].removeChild(arrChartObj[i].firstChild);
			}
			
			arrChartObj[i].innerHTML = "";
			
		}
		
	},
	
	getNextTime : function(stadate){
	
		var retTime = new Date(stadate);
		switch(ChartData.range){
			// 1시간
			case "1d" :							
				retTime.setHours(retTime.getHours() + 1);
				break;
			// 1일
			case "5d" :							
				retTime.setDate(retTime.getDate() + 1);
				break;
			// 1달
			case "3m" :
			case "6m" :
				retTime.setDate(1);
				retTime.setMonth(retTime.getMonth() + 1);
				break;
			// 2달						
			case "1y" :							
				retTime.setDate(1);
				retTime.setMonth(retTime.getMonth() + 2);
				break;
		}
		
		return retTime;
		
	},
	
	getPixTime : function(stadate){
		
		switch(ChartData.range){
						
			case "1d" :
			
				if(stadate.getHours() == 0){	
									
					return 12;					
				}else if(stadate.getHours() > 12){	
									
					return stadate.getHours()-12;					
				}else{
					
					return stadate.getHours();
				}
				
			case "5d" :	return stadate.getDate();
			case "3m" :	
			case "6m" :			
			case "1y" :	
					return stadate.getMonth()+1;
				
		}
		
	},
	
		chekBrowser : function(){
	    var isStickChart = ( navigator.userAgent.indexOf("Jasmine/0.8") != -1 || navigator.userAgent.indexOf("Jasmine/1.0") != -1 || navigator.userAgent.indexOf("Dolfin/1.0") != -1 || navigator.userAgent.indexOf("Dolfin/1.5") != -1) ? true : false;
	    return isStickChart;
	}

}	�������DCB:   �f     
var tmpTotalValue = "";
tmpTotalValue += "<ROOT><Contents> <Content> <Type>1</Type> <Enable>1</Enable> </Content> <Content> <Type>2</Type> <Enable>1</Enable> </Content> <Content> <Type>3</Type> <Enable>0</Enable> </Content> <Content> <Type>4</Type> <Enable>0</Enable> </Content> </Contents>";
tmpTotalValue += "<AP> <AutoRefresh>1</AutoRefresh> <AutoScroll>1</AutoScroll> </AP>";
//tmpTotalValue += "<Accuweather><AutoRefresh>0</AutoRefresh><AutoScroll>1</AutoScroll><Unit>0</Unit><CityInfo><City><Name>Barcelona</Name><State>Spain(Catalonia)</State><Location>EUR|ES|SP008|BARCELONA</Location></City><City><Name>Madrid</Name><State>Spain(Madrid)</State><Location>EUR|ES|SP013|Madrid</Location></City><City><Name>Seoul</Name><State>South Korea(Teukbyeolsi)</State><Location>ASI|KR|KS013|SEOUL</Location></City></CityInfo></Accuweather>";

tmpTotalValue += "<Accuweather><AutoRefresh>1</AutoRefresh><AutoScroll>1</AutoScroll><Unit>1</Unit><CityInfo><City><Name>Bo</Name><State>Ghana</State><Location>AFR|GH|GH000|BO</Location></City><City><Name>Seoul</Name><State>South Korea(Teukbyeolsi)</State><Location>ASI|KR|KS013|SEOUL</Location></City><City><Name>Helsinki</Name><State>Finland(Etela-Suomen Laani)</State><Location>EUR|FI|FI002|HELSINKI</Location></City><City><Name>Tokyo</Name><State>Japan(Tokyo)</State><Location>ASI|JP|JA041|TOKYO</Location></City><City><Name>San Francisco</Name><State>Argentina(Catamarca)</State><Location>SAM|AR|AR002|SAN FRANCISCO</Location></City>;"
tmpTotalValue += "<City><Name>Kon</Name><State>Burkina Faso</State><Location>AFR|BF|UV000|KON</Location></City><City><Name>Wellington</Name><State>New Zealand</State><Location>OCN|NZ|NZ000|WELLINGTON</Location></City><City><Name>Busan</Name><State>South Korea(Pusan-Gwangyoksi)</State><Location>ASI|KR|KS012|BUSAN</Location></City><City><Name>Osaka</Name><State>Japan(Gifu)</State><Location>ASI|JP|JA009|OSAKA</Location></City><City><Name>Goi</Name><State>Pakistan(Azad Kashmir)</State><Location>ASI|PK|PK001|GOI</Location></City></CityInfo></Accuweather>";


tmpTotalValue += "<Finance><AutoRefresh>1</AutoRefresh><AutoScroll>1</AutoScroll><StockInfo><Stock><Name>SamsungElec</Name><Symbol>005930.KS</Symbol><Link>http://m.yahoo.com/s/samsungwi/yfinance/quote/005930.KS?.first=1</Link><Exchange>Korea</Exchange></Stock><Stock><Name>KOSPI Composite Index</Name><Symbol>^KS11</Symbol><Link>http://m.yahoo.com/s/samsungwi/yfinance/quote/%5EKS11?.first=1</Link><Exchange>Korea</Exchange></Stock><Stock><Name>Dow Jones Industrial Average</Name><Symbol>^DJI</Symbol><Link>http://m.yahoo.com/s/samsungwi/yfinance/quote/%5EDJI?.first=1</Link><Exchange></Exchange></Stock><Stock><Name>NASDAQ Composite</Name><Symbol>^IXIC</Symbol><Link>http://m.yahoo.com/s/samsungwi/yfinance/quote/%5EIXIC?.first=1</Link><Exchange>NASDAQ</Exchange></Stock></StockInfo></Finance></ROOT>";

//var tmpAccuData = "<Accuweather><WeatherInfo><Weather><Name>Barcelona</Name><Location>EUR|ES|SP008|BARCELONA</Location><CurrTemperature>3</CurrTemperature><Icon>35</Icon><HighTemperature>9</HighTemperature><LowTemperature>2</LowTemperature><State>Partly Cloudy</State><LastUpdateTick>1266038217281</LastUpdateTick><obsdate>2/13/2010</obsdate><daycode>Saturday</daycode><obsdate1>2/14/2010</obsdate1><obsdate2>2/15/2010</obsdate2><obsdate3>2/16/2010</obsdate3><WeatherIcon1>03</WeatherIcon1><WeatherIcon2>07</WeatherIcon2><WeatherIcon3>08</WeatherIcon3><hightemperature1>8</hightemperature1><hightemperature2>10</hightemperature2><hightemperature3>12</hightemperature3><lowtemperature1>3</lowtemperature1><lowtemperature2>7</lowtemperature2><lowtemperature3>8</lowtemperature3></Weather><Weather><Name>Madrid</Name><Location>EUR|ES|SP013|Madrid</Location><CurrTemperature>3</CurrTemperature><Icon>35</Icon><HighTemperature>8</HighTemperature><LowTemperature>3</LowTemperature><State>Partly Cloudy</State><LastUpdateTick>1266471398386</LastUpdateTick><obsdate>2/18/2010</obsdate><daycode>Thursday</daycode><obsdate1>2/19/2010</obsdate1><obsdate2>2/20/2010</obsdate2><obsdate3>2/21/2010</obsdate3><WeatherIcon1>13</WeatherIcon1><WeatherIcon2>03</WeatherIcon2><WeatherIcon3>29</WeatherIcon3><hightemperature1>10</hightemperature1><hightemperature2>9</hightemperature2><hightemperature3>6</hightemperature3><lowtemperature1>-1</lowtemperature1><lowtemperature2>-1</lowtemperature2><lowtemperature3>6</lowtemperature3>";
//	tmpAccuData += "<Weather><Name>Helsinki</Name><Location>EUR|FI|FI002|HELSINKI</Location><CurrTemperature>3</CurrTemperature><Icon>35</Icon><HighTemperature>8</HighTemperature><LowTemperature>3</LowTemperature><State>Partly Cloudy</State><LastUpdateTick>1266471398386</LastUpdateTick><obsdate>2/18/2010</obsdate><daycode>Thursday</daycode><obsdate1>2/19/2010</obsdate1><obsdate2>2/20/2010</obsdate2><obsdate3>2/21/2010</obsdate3><WeatherIcon1>13</WeatherIcon1><WeatherIcon2>03</WeatherIcon2><WeatherIcon3>29</WeatherIcon3><hightemperature1>10</hightemperature1><hightemperature2>9</hightemperature2><hightemperature3>6</hightemperature3><lowtemperature1>-1</lowtemperature1><lowtemperature2>-1</lowtemperature2><lowtemperature3>6</lowtemperature3></Weather></WeatherInfo></Accuweather>"



var tmpAccuData ="<Accuweather>";
tmpAccuData +="<WeatherInfo>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>Bo</Name>";
tmpAccuData +="<Location>AFR|GH|GH000|BO</Location>";
tmpAccuData +="<CurrTemperature>39</CurrTemperature>";
tmpAccuData +="<Icon>01</Icon>";
tmpAccuData +="<HighTemperature>42</HighTemperature>";
tmpAccuData +="<LowTemperature>22</LowTemperature>";
tmpAccuData +="<State>Sunny</State>";
tmpAccuData +="<LastUpdateTick>1266934464000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/23/2010</obsdate>";
tmpAccuData +="<daycode>Tuesday</daycode>";
tmpAccuData +="<obsdate1>2/24/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/25/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/26/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>30</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>01</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>01</WeatherIcon3>";
tmpAccuData +="<hightemperature1>43</hightemperature1>";
tmpAccuData +="<hightemperature2>42</hightemperature2>";
tmpAccuData +="<hightemperature3>41</hightemperature3>";
tmpAccuData +="<lowtemperature1>22</lowtemperature1>";
tmpAccuData +="<lowtemperature2>23</lowtemperature2>";
tmpAccuData +="<lowtemperature3>24</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>Seoul</Name>";
tmpAccuData +="<Location>ASI|KR|KS013|SEOUL</Location>";
tmpAccuData +="<CurrTemperature>17</CurrTemperature>";
tmpAccuData +="<Icon>06</Icon>";
tmpAccuData +="<HighTemperature>18</HighTemperature>";
tmpAccuData +="<LowTemperature>7</LowTemperature>";
tmpAccuData +="<State>Mostly Cloudy</State>";
tmpAccuData +="<LastUpdateTick>1267003557000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/24/2010</obsdate>";
tmpAccuData +="<daycode>Wednesday</daycode>";
tmpAccuData +="<obsdate1>2/25/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/26/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/27/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>18</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>04</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>13</WeatherIcon3>";
tmpAccuData +="<hightemperature1>16</hightemperature1>";
tmpAccuData +="<hightemperature2>13</hightemperature2>";
tmpAccuData +="<hightemperature3>7</hightemperature3>";
tmpAccuData +="<lowtemperature1>-1</lowtemperature1>";
tmpAccuData +="<lowtemperature2>-4</lowtemperature2>";
tmpAccuData +="<lowtemperature3>-1</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>Helsinki</Name>";
tmpAccuData +="<Location>EUR|FI|FI002|HELSINKI</Location>";
tmpAccuData +="<CurrTemperature>1</CurrTemperature>";
tmpAccuData +="<Icon>06</Icon>";
tmpAccuData +="<HighTemperature>1</HighTemperature>";
tmpAccuData +="<LowTemperature>1</LowTemperature>";
tmpAccuData +="<State>Mostly Cloudy</State>";
tmpAccuData +="<LastUpdateTick>1267003557000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/24/2010</obsdate>";
tmpAccuData +="<daycode>Wednesday</daycode>";
tmpAccuData +="<obsdate1>2/25/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/26/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/27/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>18</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>04</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>13</WeatherIcon3>";
tmpAccuData +="<hightemperature1>16</hightemperature1>";
tmpAccuData +="<hightemperature2>13</hightemperature2>";
tmpAccuData +="<hightemperature3>7</hightemperature3>";
tmpAccuData +="<lowtemperature1>-1</lowtemperature1>";
tmpAccuData +="<lowtemperature2>-4</lowtemperature2>";
tmpAccuData +="<lowtemperature3>-1</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>Tokyo</Name>";
tmpAccuData +="<Location>ASI|JP|JA041|TOKYO</Location>";
tmpAccuData +="<CurrTemperature>1</CurrTemperature>";
tmpAccuData +="<Icon>06</Icon>";
tmpAccuData +="<HighTemperature>1</HighTemperature>";
tmpAccuData +="<LowTemperature>1</LowTemperature>";
tmpAccuData +="<State>Mostly Cloudy</State>";
tmpAccuData +="<LastUpdateTick>1267003557000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/24/2010</obsdate>";
tmpAccuData +="<daycode>Wednesday</daycode>";
tmpAccuData +="<obsdate1>2/25/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/26/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/27/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>18</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>04</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>13</WeatherIcon3>";
tmpAccuData +="<hightemperature1>16</hightemperature1>";
tmpAccuData +="<hightemperature2>13</hightemperature2>";
tmpAccuData +="<hightemperature3>7</hightemperature3>";
tmpAccuData +="<lowtemperature1>-1</lowtemperature1>";
tmpAccuData +="<lowtemperature2>-4</lowtemperature2>";
tmpAccuData +="<lowtemperature3>-1</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>San Francisco</Name>";
tmpAccuData +="<Location>SAM|AR|AR002|SAN FRANCISCO</Location>";
tmpAccuData +="<CurrTemperature>1</CurrTemperature>";
tmpAccuData +="<Icon>06</Icon>";
tmpAccuData +="<HighTemperature>1</HighTemperature>";
tmpAccuData +="<LowTemperature>1</LowTemperature>";
tmpAccuData +="<State>Mostly Cloudy</State>";
tmpAccuData +="<LastUpdateTick>1267003557000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/24/2010</obsdate>";
tmpAccuData +="<daycode>Wednesday</daycode>";
tmpAccuData +="<obsdate1>2/25/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/26/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/27/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>18</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>04</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>13</WeatherIcon3>";
tmpAccuData +="<hightemperature1>16</hightemperature1>";
tmpAccuData +="<hightemperature2>13</hightemperature2>";
tmpAccuData +="<hightemperature3>7</hightemperature3>";
tmpAccuData +="<lowtemperature1>-1</lowtemperature1>";
tmpAccuData +="<lowtemperature2>-4</lowtemperature2>";
tmpAccuData +="<lowtemperature3>-1</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>Kon</Name>";
tmpAccuData +="<Location>AFR|BF|UV000|KON</Location>";
tmpAccuData +="<CurrTemperature>1</CurrTemperature>";
tmpAccuData +="<Icon>06</Icon>";
tmpAccuData +="<HighTemperature>1</HighTemperature>";
tmpAccuData +="<LowTemperature>1</LowTemperature>";
tmpAccuData +="<State>Mostly Cloudy</State>";
tmpAccuData +="<LastUpdateTick>1267003557000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/24/2010</obsdate>";
tmpAccuData +="<daycode>Wednesday</daycode>";
tmpAccuData +="<obsdate1>2/25/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/26/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/27/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>18</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>04</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>13</WeatherIcon3>";
tmpAccuData +="<hightemperature1>16</hightemperature1>";
tmpAccuData +="<hightemperature2>13</hightemperature2>";
tmpAccuData +="<hightemperature3>7</hightemperature3>";
tmpAccuData +="<lowtemperature1>-1</lowtemperature1>";
tmpAccuData +="<lowtemperature2>-4</lowtemperature2>";
tmpAccuData +="<lowtemperature3>-1</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>Wellington</Name>";
tmpAccuData +="<Location>OCN|NZ|NZ000|WELLINGTON</Location>";
tmpAccuData +="<CurrTemperature>1</CurrTemperature>";
tmpAccuData +="<Icon>06</Icon>";
tmpAccuData +="<HighTemperature>1</HighTemperature>";
tmpAccuData +="<LowTemperature>1</LowTemperature>";
tmpAccuData +="<State>Mostly Cloudy</State>";
tmpAccuData +="<LastUpdateTick>1267003557000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/24/2010</obsdate>";
tmpAccuData +="<daycode>Wednesday</daycode>";
tmpAccuData +="<obsdate1>2/25/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/26/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/27/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>18</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>04</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>13</WeatherIcon3>";
tmpAccuData +="<hightemperature1>16</hightemperature1>";
tmpAccuData +="<hightemperature2>13</hightemperature2>";
tmpAccuData +="<hightemperature3>7</hightemperature3>";
tmpAccuData +="<lowtemperature1>-1</lowtemperature1>";
tmpAccuData +="<lowtemperature2>-4</lowtemperature2>";
tmpAccuData +="<lowtemperature3>-1</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>Busan</Name>";
tmpAccuData +="<Location>ASI|KR|KS012|BUSAN</Location>";
tmpAccuData +="<CurrTemperature>1</CurrTemperature>";
tmpAccuData +="<Icon>06</Icon>";
tmpAccuData +="<HighTemperature>1</HighTemperature>";
tmpAccuData +="<LowTemperature>1</LowTemperature>";
tmpAccuData +="<State>Mostly Cloudy</State>";
tmpAccuData +="<LastUpdateTick>1267003557000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/24/2010</obsdate>";
tmpAccuData +="<daycode>Wednesday</daycode>";
tmpAccuData +="<obsdate1>2/25/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/26/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/27/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>18</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>04</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>13</WeatherIcon3>";
tmpAccuData +="<hightemperature1>16</hightemperature1>";
tmpAccuData +="<hightemperature2>13</hightemperature2>";
tmpAccuData +="<hightemperature3>7</hightemperature3>";
tmpAccuData +="<lowtemperature1>-1</lowtemperature1>";
tmpAccuData +="<lowtemperature2>-4</lowtemperature2>";
tmpAccuData +="<lowtemperature3>-1</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>Osaka</Name>";
tmpAccuData +="<Location>ASI|JP|JA009|OSAKA</Location>";
tmpAccuData +="<CurrTemperature>1</CurrTemperature>";
tmpAccuData +="<Icon>06</Icon>";
tmpAccuData +="<HighTemperature>1</HighTemperature>";
tmpAccuData +="<LowTemperature>1</LowTemperature>";
tmpAccuData +="<State>Mostly Cloudy</State>";
tmpAccuData +="<LastUpdateTick>1267003557000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/24/2010</obsdate>";
tmpAccuData +="<daycode>Wednesday</daycode>";
tmpAccuData +="<obsdate1>2/25/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/26/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/27/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>18</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>04</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>13</WeatherIcon3>";
tmpAccuData +="<hightemperature1>16</hightemperature1>";
tmpAccuData +="<hightemperature2>13</hightemperature2>";
tmpAccuData +="<hightemperature3>7</hightemperature3>";
tmpAccuData +="<lowtemperature1>-1</lowtemperature1>";
tmpAccuData +="<lowtemperature2>-4</lowtemperature2>";
tmpAccuData +="<lowtemperature3>-1</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="<Weather>";
tmpAccuData +="<Name>Goi</Name>";
tmpAccuData +="<Location>ASI|PK|PK001|GOI</Location>";
tmpAccuData +="<CurrTemperature>1</CurrTemperature>";
tmpAccuData +="<Icon>06</Icon>";
tmpAccuData +="<HighTemperature>1</HighTemperature>";
tmpAccuData +="<LowTemperature>1</LowTemperature>";
tmpAccuData +="<State>Mostly Cloudy</State>";
tmpAccuData +="<LastUpdateTick>1267003557000</LastUpdateTick>";
tmpAccuData +="<obsdate>2/24/2010</obsdate>";
tmpAccuData +="<daycode>Wednesday</daycode>";
tmpAccuData +="<obsdate1>2/25/2010</obsdate1>";
tmpAccuData +="<obsdate2>2/26/2010</obsdate2>";
tmpAccuData +="<obsdate3>2/27/2010</obsdate3>";
tmpAccuData +="<WeatherIcon1>18</WeatherIcon1>";
tmpAccuData +="<WeatherIcon2>04</WeatherIcon2>";
tmpAccuData +="<WeatherIcon3>13</WeatherIcon3>";
tmpAccuData +="<hightemperature1>16</hightemperature1>";
tmpAccuData +="<hightemperature2>13</hightemperature2>";
tmpAccuData +="<hightemperature3>7</hightemperature3>";
tmpAccuData +="<lowtemperature1>-1</lowtemperature1>";
tmpAccuData +="<lowtemperature2>-4</lowtemperature2>";
tmpAccuData +="<lowtemperature3>-1</lowtemperature3>";
tmpAccuData +="</Weather>";
tmpAccuData +="</WeatherInfo>";
tmpAccuData +="</Accuweather>";

var tmpFinanceData = "<YahooFinance><LastUpdateTick>1265759978195</LastUpdateTick><StockPriceInfo><StockPrice><Name>SamsungElec</Name><Symbol>005930.KS</Symbol><Price>761000</Price><Change>0</Change><Percent>0.00</Percent><Timestamp>1265695200</Timestamp></StockPrice><StockPrice><Name>KOSPI Composite I</Name><Symbol>^KS11</Symbol><Price>1570.49</Price><Change>0</Change><Percent>0.00</Percent><Timestamp>1265706180</Timestamp></StockPrice><StockPrice><Name>Dow Jones Industr</Name><Symbol>^DJI</Symbol><Price>10058.64</Price><Change>+150.25</Change><Percent>1.52</Percent><Timestamp>1265749380</Timestamp></StockPrice><StockPrice><Name>NASDAQ Composite</Name><Symbol>^IXIC</Symbol><Price>2150.87</Price><Change>+24.82</Change><Percent>1.17</Percent><Timestamp>1265754600</Timestamp></StockPrice></StockPriceInfo></YahooFinance>";
var tmpApData = "<ApNews><LastUpdateTick>1265451665546</LastUpdateTick><NewsInfo><News><Title>Snow piles up, paralyzing nation's capital</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=p2pCBLhi</Link><Image>http://m.apnews.mobi/media/render.htm?m=77038296</Image><pubDate>Sat, 06 Feb 2010 08:49:26 GMT</pubDate><Content>WASHINGTON (AP) - A blizzard battered the Mid-Atlantic region on Saturday, ";
tmpApData += "quickly dumping large amounts of snow on that piled...</Content></News><News><Title>European crisis highlights fragile global recovery</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=SusV4fbi</Link><Image>http://m.apnews.mobi/media/render.htm?m=77038350</Image><pubDate>Sat, 06 Feb 2010 08:41:41 GMT</pubDate><Content>IQALUIT, Nunavut (AP) - A crisis in Europe over unsustainable government "; 
tmpApData += "debts that sparked renewed global market turmoil leapt to...</Content></News><News><Title>Japanese media criticize Toyota chief for response</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=CJDosoyo</Link><Image>http://m.apnews.mobi/media/render.htm?m=76995354</Image><pubDate>Sat, 06 Feb 2010 10:13:39 GMT</pubDate><Content>TOKYO (AP) - Japanese media sharply criticized Toyota's president Saturday ";
tmpApData += "for what they called a delayed and unconvincing explanation for...</Content></News><News><Title>Alito objected to Obama's history claim</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=Jw8FjHlb</Link><Image>http://m.apnews.mobi/media/render.htm?m=77038368</Image><pubDate>Sat, 06 Feb 2010 09:32:15 GMT</pubDate><Content>WASHINGTON (AP) - Still wonder exactly why Justice Samuel Alito shook his ";
tmpApData += "head and mouthed the words 'not true' during...</Content></News><News><Title>Palin e-mails suggest husband's role in governing</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=I2K9Ckpm</Link><Image>http://m.apnews.mobi/media/render.htm?m=76824607</Image><pubDate>Sat, 06 Feb 2010 08:44:27 GMT</pubDate><Content>JUNEAU, Alaska (AP) - E-mails shed new light on Todd Palin's role while his ";
tmpApData += "wife was Alaska's governor, showing that...</Content></News><News><Title>US missionary freed by NKorea starts journey home</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=zWqJY9wI</Link><Image>http://m.apnews.mobi/media/render.htm?m=76966963</Image><pubDate>Sat, 06 Feb 2010 09:24:14 GMT</pubDate><Content>BEIJING (AP) - Looking pale and drawn, an American missionary headed home ";
tmpApData += "Saturday after North Korea released him from six...</Content></News><News><Title>Afghan police patrol kills 7 civilians</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=1ZlcUxuE</Link><Image>http://m.apnews.mobi/media/render.htm?m=76961536</Image><pubDate>Sat, 06 Feb 2010 08:45:13 GMT</pubDate><Content>KANDAHAR, Afghanistan (AP) - Afghan border police mistook a group of ";
tmpApData += "villagers gathering wood near the Pakistan border as insurgents...</Content></News><News><Title>Obama admits health care overhaul may die on Hill</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=BvjNUP04</Link><Image>http://m.apnews.mobi/media/render.htm?m=76775386</Image><pubDate>Sat, 06 Feb 2010 08:45:32 GMT</pubDate><Content>WASHINGTON (AP) - No, maybe he can't. President Barack Obama, who insisted "; 
tmpApData += "he would succeed where other presidents had failed...</Content></News><News><Title>Police: Sheen vehicle stolen, crashed in ravine</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=JGG1kqji</Link><Image>http://m.apnews.mobi/media/render.htm?m=76792281</Image><pubDate>Sat, 06 Feb 2010 08:47:24 GMT</pubDate><Content>LOS ANGELES (AP) - A Mercedes that Charlie Sheen reported stolen from his ";
tmpApData += "Sherman Oaks home was found overturned hundreds...</Content></News><News><Title>Goodell hopes union is wrong about lockout chances</Title><Link>http://m.apnews.mobi/ap/db_36972/contentdetail.htm?contentguid=WDPN4s2f</Link><Image>http://m.apnews.mobi/media/render.htm?m=76775451</Image><pubDate>Sat, 06 Feb 2010 08:49:12 GMT</pubDate><Content>FORT LAUDERDALE, Fla. (AP) - The only thing certain about pro football for ";
tmpApData += "the rest of this year is that...</Content></News></NewsInfo></ApNews>";


var contentInfo;
var apInfo;
var accuInfo;
var yahooInfo;

//var path = "/Osp/Applications/a9n7k7w95d/Data/";		// setting file path


var path = "/Osp/Applications/a9n7k7w95d/Share/"; 		// setting file path  0407 요청변경
var mainfilename = "settingmain.xml";	// setting file name
var apfilename = "settingap.xml";	// setting file name
var accufilename = "settingaccuweather.xml";	// setting file name
var financefilename = "settingfinance.xml";	// setting file name


var accuData_filename = "accuweather.xml";
var financeData_filename = "yahoofinance.xml";
var apData_filename = "apnews.xml";


function getFileData(fileNm){
	var fileData = "";
	/*
	try{
		var temp = bondi.filesystem.resolve(path+fileNm);
		var rstream = temp.open("r", "UTF-8");
		fileData = rstream.read(0);
		rstream.close();
		fileData =fileData.replace(/&/gi, "&amp;");
		return fileData;
	}catch(e){
	//	confirm(e.message);
		/*
		if(accuData_filename == fileNm){
			fileData = tmpAccuData;
		}else if(financeData_filename == fileNm){
			fileData = tmpFinanceData;
		}else if(apData_filename == fileNm){
			fileData = tmpApData;
		}
		*/
		fileData = "";  // 브라우져 test off
		return fileData;
	//}
}

function writeFileData(fileNm, fileData){
	var temp = null;
    var wpath ="/Media/Others/"  
       try{
             temp = bondi.filesystem.resolve(wpath+fileNm);
       } catch(e){}
       
       try{
             //var temp = bondi.filesystem.resolve(path+fileNm);
             //if(temp == null){
             if(temp == null){
                 var temp2 = bondi.filesystem.resolve(wpath);
                 temp = temp2.createFile(fileNm);
             }/*else{
           // 	 if(temp.deleteFile()){
	            	// temp = null;
	            	 
	            	 var temp2 = bondi.filesystem.resolve(path);
	                 temp = temp2.createFile(fileNm);
            	 }
          //   }*/
             
             var rstream = temp.open("a", "UTF-8");
             rstream.write(fileData);
             rstream.close();
             
             return fileData;
       }catch(e){
       //	alert("bondi");
			if(accuData_filename == fileNm){
				tmpAccuData = fileData;
			}else if(financeData_filename == fileNm){
				tmpFinanceData = fileData;
			}else if(apData_filename == fileNm){
				tmpApData = fileData;
			}
	}
}


// setting정보를 가져온다.
function getInfoAlarmSettingValue(){
	try{

		var totalXml = "<ROOT>";
		
		var temp = bondi.filesystem.resolve(path+mainfilename);
		var rstream = temp.open("r", "UTF-8");
		totalXml += rstream.read(0);
		rstream.close(); 
		
		var temp = bondi.filesystem.resolve(path+apfilename);
		var rstream = temp.open("r", "UTF-8");
		totalXml += rstream.read(0);
		rstream.close();
		
		temp = bondi.filesystem.resolve(path+accufilename);
		rstream = temp.open("r", "UTF-8");
		totalXml += rstream.read(0);
		rstream.close();
		
		temp = bondi.filesystem.resolve(path+financefilename);
		var rstream= temp.open("r", "UTF-8");
		totalXml += rstream.read(0);
		rstream.close();
		
		totalXml += "</ROOT>";
		
		totalXml = totalXml.replace(/&/gi, "&amp;");
		//alert("setting file's read success!");
/*		
		var totalXml = "";
		totalXml += "<ROOT><Contents> <Content> <Type>1</Type> <Enable>1</Enable> </Content> <Content> <Type>2</Type> <Enable>1</Enable> </Content> <Content> <Type>3</Type> <Enable>1</Enable> </Content> <Content> <Type>4</Type> <Enable>1</Enable> </Content> </Contents>";
		totalXml += "<AP> <AutoRefresh>1</AutoRefresh> <AutoScroll>1</AutoScroll> </AP>";
		totalXml += "<Accuweather> <AutoRefresh>2</AutoRefresh> <Unit>0</Unit> <CityInfo> <City> <Name>Suwon</Name> <State>South Korea(Kyonggi-Do)</State> <Location>ASI|KR|KS009|SUWON</Location> </City><City> <Name>Seoul</Name> <State>South Korea(Teukbyeolsi)</State> <Location>ASI|KR|KS013|SEOUL</Location> </City> </CityInfo> </Accuweather>";
		totalXml += "<Finance> <AutoRefresh>3</AutoRefresh> <AutoScroll>1</AutoScroll> <StockInfo> <Stock> <Name>SamsungElec</Name> <Symbol>005930.KS</Symbol> <Link>http://m.yahoo.com/s/samsungwi/yfinance/quote/005930.KS?.first=1</Link> <Exchange>KSE</Exchange> </Stock><Stock> <Name>SamsungElec</Name> <Symbol>GOOG</Symbol> <Link>http://m.yahoo.com/s/samsungwi/yfinance/quote/005930.KS?.first=1</Link> <Exchange>KSE</Exchange> </Stock>  </StockInfo> </Finance></ROOT>";
*/
		
		return totalXml;
	}catch(e){
		tmpTotalValue = ""; // 브라우져 test off
		return tmpTotalValue;
	}
}

function getContentInfo(){
	return contentInfo;
}

function getApInfo(){
	return apInfo;	
}

function getAccuInfo(){
	return accuInfo;
}

function getYahooInfo(){
	return yahooInfo;
}

// setting정보를 분류한다.
function loadInfoAlarmSettingValue(){
	var totalValue = getInfoAlarmSettingValue();
	
	if(totalValue!=null && !procXmlNode.isNull(totalValue)){
		var settingList = getTextToXmlDOM(totalValue);
		
		contentInfo = settingList.getElementsByTagName("Contents")[0];
		apInfo = settingList.getElementsByTagName("AP")[0];
		accuInfo = settingList.getElementsByTagName("Accuweather")[0];
		yahooInfo = settingList.getElementsByTagName("Finance")[0];
	}
}


�DCB:   �[     
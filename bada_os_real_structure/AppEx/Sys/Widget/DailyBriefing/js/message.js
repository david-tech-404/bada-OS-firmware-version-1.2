/**
 * 가이드 메시지 처리.
 * 지원 언어 : EN
 */
function GetMessage(msgId){
	switch(getLanguage()) {
		case "en":
			switch(msgId){
				case "Loading...":                  						return "Loading...";
				case "No data":                  							return "No data";
				case "No city selected.":           						return "No city selected";
				case "No items selected.":          						return "No items selected";
				case "Network connection error.":   						return "Network connection error";
				case "msg accesserror":										return "Please check your<br />network connection";
				case "OK": 													return "OK";
				case "No subject":                  						return "No subject";		
				case "No schedules":										return "No schedules";
				case "Jan.":                  								return "Jan.";
				case "Feb.":                  								return "Feb.";
				case "Mar.":                  								return "Mar.";
				case "Apr.":                  								return "Apr.";
				case "May":                  								return "May";
				case "Jun.":                  								return "Jun.";
				case "Jul.":                  								return "Jul.";
				case "Aug.":                  								return "Aug.";
				case "Sep.":                  								return "Sep.";				
				case "Oct.":                  								return "Oct.";
				case "Nov.":                  								return "Nov.";
				case "Dec.":                  								return "Dec.";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Tap to connect";
				case "Quotes delayed.":                  					return "Quotes delayed.";
				case "Daily briefing":                  					return "Daily briefing";
				default:													return msgId;
			
			}
		break;
		
		case "fr":
			switch(msgId){
				case "Loading...":                  						return "Chargement...";
				case "No data":                  							return "Aucune donnée";
				case "No city selected.":           						return "Aucune ville sélectionnée";
				case "No items selected.":          						return "Aucun élément sélectionné";
				case "Network connection error.":   						return "Erreur connexion réseau";
				case "msg accesserror":										return "Vérifiez l'accès au réseau";
				case "OK": 													return "OK";
				case "No subject":                                          return "Sans objet";	 //약어	 	
				case "No schedules":										return "Aucune programmation";
				case "Jan.":                                                return "Jan.";
				case "Feb.":                                                return "Fév.";
				case "Mar.":                                                return "Mars";
				case "Apr.":                                                return "Avr.";
				case "May":                                                 return "Mai";
				case "Jun.":                                                return "Jui.";
				case "Jul.":                                                return "Juil.";
				case "Aug.":                                                return "Aoû.";
				case "Sep.":                                                return "Sep.";
				case "Oct.":                                                return "Oct.";
				case "Nov.":                                                return "Nov.";
				case "Dec.":                                                return "Déc.";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Appuyez pour vous connecter";
				case "Daily briefing":                  					return "Mon Quotidien";
				default:													return msgId;
			}
		break;
		
		case "de":
			switch(msgId){
				case "Loading...":                  						return "Ladevorgang läuft";
				case "No data":                  							return "Keine Daten";
				case "No city selected.":           						return "Keine Stadt ausgewählt";
				case "No items selected.":          						return "Keine Elemente ausgewählt";
				case "Network connection error.":   						return "Netzwerk-<br/>verbindungsfehler";
				case "msg accesserror":										return "Netzzugriff überprüfen";
				case "OK": 													return "OK";
				case "No subject":                                          return "Kein Betreff";			
				case "No schedules":										return "Keine Termine";
				case "Jan.":                                                return "Jan.";
				case "Feb.":                                                return "Feb.";
				case "Mar.":                                                return "Mär.";
				case "Apr.":                                                return "Apr.";
				case "May":                                                 return "Mai";
				case "Jun.":                                                return "Jun.";
				case "Jul.":                                                return "Jul.";
				case "Aug.":                                                return "Aug.";
				case "Sep.":                                                return "Sep.";
				case "Oct.":                                                return "Okt.";
				case "Nov.":                                                return "Nov.";
				case "Dec.":                                                return "Dez.";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Zum Verbinden tippen";
				case "Daily briefing":                  					return "Daily Briefing";
				default:													return msgId;					
			}
		break;
		
		case "nl":
			switch(msgId){
				case "Loading...":                  						return "Laden...";
				case "No data":                  							return "Geen gegevens";
				case "No city selected.":           						return "Geen plaats geselecteerd";
				case "No items selected.":          						return "Geen items geselecteerd";
				case "Network connection error.":   						return "Fout bij<br />verbinden met netwerk.";
				case "msg accesserror":										return "Controleer netwerktoegang";
				case "OK": 													return "OK";
				case "No subject":                                          return "Geen onderwerp";		
				case "No schedules":										return "Geen planningen";
				case "Jan.":                                                return "jan";
				case "Feb.":                                                return "feb";
				case "Mar.":                                                return "mrt";
				case "Apr.":                                                return "apr";
				case "May":                                                 return "mei";
				case "Jun.":                                                return "jun";
				case "Jul.":                                                return "jul";
				case "Aug.":                                                return "aug";
				case "Sep.":                                                return "sep";
				case "Oct.":                                                return "okt";
				case "Nov.":                                                return "nov";
				case "Dec.":                                                return "dec";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Tik voor verbinding";
				case "Daily briefing":                  					return "Daily briefing";
				default:													return msgId;
			}
		break;
		
		case "it":
			switch(msgId){
				case "Loading...":                  						return "Caricamento";
				case "No data":                  							return "Nessun dato";
				case "No city selected.":           						return "Nessuna città selezionata";
				case "No items selected.":          						return "Nessun elemento selezionato";
				case "Network connection error.":   						return "Errore di connessione di rete";
				case "msg accesserror":										return "Verificare accesso alla rete";
				case "OK": 													return "OK";
				case "No subject":                                          return "Nessun oggetto";		
				case "No schedules":										return "Nessun programma";
				case "Jan.":                                                return "Gen";
				case "Feb.":                                                return "Feb";
				case "Mar.":                                                return "Mar";
				case "Apr.":                                                return "Apr";
				case "May":                                                 return "Mag";
				case "Jun.":                                                return "Giu";
				case "Jul.":                                                return "Lug";
				case "Aug.":                                                return "Ago";
				case "Sep.":                                                return "Set";
				case "Oct.":                                                return "Ott";
				case "Nov.":                                                return "Nov";
				case "Dec.":                                                return "Dic";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Toccare per connettersi";
				case "Daily briefing":                  					return "Daily briefing"; //Riunione quotidiana -->Daily briefing
				default:													return msgId;
			}
		break;
		
		case "pt":
			switch(msgId){
				case "Loading...":                  						return "A carregar";
				case "No data":                  							return "Nenhuns dados";
				case "No city selected.":           						return "Sem cidade seleccionada";
				case "No items selected.":          						return "Sem itens seleccionados";
				case "Network connection error.":   						return "Erro de ligação à rede";
				case "msg accesserror":										return "Verificar o acesso à rede";
				case "OK": 													return "OK";
				case "No subject":                                          return "Sem assunto";			
				case "No schedules":										return "Nenhuns compromissos";
				case "Jan.":                                                return "Jan.";
				case "Feb.":                                                return "Fev.";
				case "Mar.":                                                return "Mar.";
				case "Apr.":                                                return "Abr.";
				case "May":                                                 return "Maio";
				case "Jun.":                                                return "Jun.";
				case "Jul.":                                                return "Jul.";
				case "Aug.":                                                return "Ago.";
				case "Sep.":                                                return "Set.";
				case "Oct.":                                                return "Out.";
				case "Nov.":                                                return "Nov.";
				case "Dec.":                                                return "Dez.";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Tocar para ligar";
				case "Daily briefing":                  					return "Ref. Diárias";
				default:													return msgId;
			}
		break;
		
		case "es":
			switch(msgId){
				case "Loading...":                  						return "Cargando...";
				case "No data":                  							return "No hay datos";
				case "No city selected.":           						return "Ninguna ciudad seleccionada";
				case "No items selected.":          						return "Ningún elemento seleccionado";
				case "Network connection error.":   						return "Error de conexión de red";
				case "msg accesserror":										return "Compruebe el acceso a la red";
				case "OK": 													return "Aceptar";
				case "No subject":                                          return "Sin asunto";		
				case "No schedules":										return "Ninguna planificación";
				case "Jan.":                                                return "Ene.";
				case "Feb.":                                                return "Feb.";
				case "Mar.":                                                return "Mar.";
				case "Apr.":                                                return "Abril";
				case "May":                                                 return "Mayo";
				case "Jun.":                                                return "Junio";
				case "Jul.":                                                return "Julio";
				case "Aug.":                                                return "Ago";
				case "Sep.":                                                return "Sep.";
				case "Oct.":                                                return "Oct.";
				case "Nov.":                                                return "Nov.";
				case "Dec.":                                                return "Dic.";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Pulse para conectar";
				case "Daily briefing":                  					return "Resumen del día";
				default:													return msgId;
			}
		break;
		
		case "pl":
			switch(msgId){
				case "Loading...":                  						return "Ładuję...";
				case "No contents":                 						return "Brak zawartości";
				case "No data":                  							return "Brak danych";
				case "No city selected.":           						return "Nie wybrano miasta";
				case "No items selected.":          						return "Nie wybrano elementów";
				case "Network connection error.":   						return "Błąd połączenia sieciowego";
				case "msg accesserror":										return "Sprawdź dostęp do sieci";
				case "OK": 													return "OK";
				case "No subject":                  						return "Brak tematu";		
				case "No schedules":										return "Brak planów";
				case "Jan.":                                                return "Sty";
				case "Feb.":                                                return "Lut";
				case "Mar.":                                                return "Mar";
				case "Apr.":                                                return "Kwi";
				case "May":                                                 return "Maj";
				case "Jun.":                                                return "Cze";
				case "Jul.":                                                return "Lip";
				case "Aug.":                                                return "Sie";
				case "Sep.":                                                return "Wrz";
				case "Oct.":                                                return "Paź";
				case "Nov.":                                                return "Lis";
				case "Dec.":                                                return "Gru";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Dotknij, aby połączyć";
				case "Daily briefing":                  					return "Skrot Dnia"; // Podsumowanie dnia  --> Skrot Dnia
				default:													return msgId;
			}
		break;
		
		case "tr":
			switch(msgId){
				case "Loading...":                  						return "Yükleniyor...";
				case "No data":                  							return "Veri yok";
				case "No city selected.":           						return "Seçilen Şehir yok";
				case "No items selected.":          						return "Seçili öğe yok";
				case "Network connection error.":   						return "Ağ bağlantısı hatası";
				case "msg accesserror":										return "Ağ erişimini kontrol et";
				case "OK": 													return "Tamam";
				case "No subject":                 							return "Konu yok";		
				case "No schedules":										return "Program yok";
				case "Jan.":                                                return "Oca.";
				case "Feb.":                                                return "Şub.";
				case "Mar.":                                                return "Mar.";
				case "Apr.":                                                return "Nis.";
				case "May":                                                 return "May.";
				case "Jun.":                                                return "Haz.";
				case "Jul.":                                                return "Tem.";
				case "Aug.":                                                return "Ağu.";
				case "Sep.":                                                return "Eyl.";
				case "Oct.":                                                return "Eki.";
				case "Nov.":                                                return "Kas.";
				case "Dec.":                                                return "Ara.";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Bağlanmak için dokunun";
				case "Daily briefing":                  					return "Günlük bilgilendirme";
				default:													return msgId;
			}
		break;
		
		case "ko":
			switch(msgId){
				case "Loading...":                  						return "로딩 중...";
				case "No data":                  							return "데이터가 없습니다";
				case "No city selected.":           						return "선택된 도시가 없습니다";
				case "No items selected.":          						return "선택된 항목이 없습니다";
				case "Network connection error.":   						return "네트워크 연결에 문제가 있습니다";
				case "msg accesserror":										return "네트워크 연결 상태를 확인하세요";
				case "OK": 													return "확인";
				case "No subject":                  						return "제목없음";		
				case "No schedules":										return "일정이 없습니다";
				case "Jan.":                                                return "1월";
				case "Feb.":                                                return "2월";
				case "Mar.":                                                return "3월";
				case "Apr.":                                                return "4월";
				case "May":                                                 return "5월";
				case "Jun.":                                                return "6월";
				case "Jul.":                                                return "7월";
				case "Aug.":                                                return "8월";
				case "Sep.":                                                return "9월";
				case "Oct.":                                                return "10월";
				case "Nov.":                                                return "11월";
				case "Dec.":                                                return "12월";
				case "am":                  								return "오전";
				case "pm":                  								return "오후";
				case "Tap to connect":                  					return "연결하려면 누르세요";
				case "Quotes delayed.":                  					return "Quotes delayed.";
				//case "Quotes delayed.":                  					return "20분 지연 시세임";
				case "Daily briefing":                  					return "데일리 브리핑";
				default:													return msgId;
			}
		break;
		//Irish 추가 10.04
		case "ga":
			switch(msgId){
				case "Loading...":                  						return "Ag lódáil...";
				case "No data":                  							return "Níl sonraí ann";
				case "No city selected.":           						return "Níl aon chathair roghnaithe";
				case "No items selected.":          						return "Níor roghnaíodh míreanna";
				case "Network connection error.":   						return "Earráid leis an nasc líonra";
				case "msg accesserror":										return "Seiceáil rochtain<br />líonra.";
				case "OK": 													return "OK";
				case "No subject":                  						return "Níl ábhar ann";		
				case "No schedules":										return "Níl sceideal ann";
				case "Jan.":                  								return "Ean.";
				case "Feb.":                  								return "Feabh.";
				case "Mar.":                  								return "Már.";
				case "Apr.":                  								return "Aib.";
				case "May":                  								return "Beal.";
				case "Jun.":                  								return "Meith.";
				case "Jul.":                  								return "Iúil";
				case "Aug.":                  								return "Lún.";
				case "Sep.":                  								return "M.F.";				
				case "Oct.":                  								return "D.F.";
				case "Nov.":                  								return "Samh.";
				case "Dec.":                  								return "Noll.";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Tapáil chun nascadh";
				case "Quotes delayed.":                  					return "Quotes delayed.";
				case "Daily briefing":                  					return "Faisnéisiú laethúil";
				default:													return msgId;
			
			}
		break;
		
		default:
			switch(msgId) {
				case "Loading...":                  						return "Loading...";
				case "No data":                  							return "No data";
				case "No city selected.":           						return "No city selected";
				case "No items selected.":          						return "No items selected";
				case "Network connection error.":   						return "Network connection error";
				case "msg accesserror":										return "Please check your<br />network connection";
				case "OK": 													return "OK";
				case "No subject":                  						return "No subject";		
				case "No schedules":										return "No schedules";
				case "Jan.":                  								return "Jan.";
				case "Feb.":                  								return "Feb.";
				case "Mar.":                  								return "Mar.";
				case "Apr.":                  								return "Apr.";
				case "May":                  								return "May";
				case "Jun.":                  								return "Jun.";
				case "Jul.":                  								return "Jul.";
				case "Aug.":                  								return "Aug.";
				case "Sep.":                  								return "Sep.";				
				case "Oct.":                  								return "Oct.";
				case "Nov.":                  								return "Nov.";
				case "Dec.":                  								return "Dec.";
				case "am":                  								return "am";
				case "pm":                  								return "pm";
				case "Tap to connect":                  					return "Tap to connect";
				case "Quotes delayed.":                  					return "Quotes delayed.";
				case "Daily briefing":                  					return "Daily briefing";
				default:
			}
		break;
	}
	
}�������������DCB:   1     
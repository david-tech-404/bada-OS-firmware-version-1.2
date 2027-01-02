    
    
    function GetMessage(msgId){
    	switch(g_lang) {
    		case "en":
    			switch(msgId){
    				case "No Search Results": 									return "No search results.";
    				case "No data to display": 									return "No data to display.";
    				case "Network connection Error":							return "Network connection error.";
    				case "Please check your network access": 					return "Please check your network access.";
    				case "Please input the word that you would like to search": return "Please input the word that you would like to search.";    				
    				case "Please do not use symbols":							return "Please do not use symbols."; 		
    				case "Refresh": 											return "Refreshing...";
    				case "Category": 											return "Category";
    				case "Top Recommended": 									return "Top recommended";
    				case "Most Downloaded": 									return "Most downloaded";
    				case "Latest": 												return "Latest";
    				case "All": 												return "All";
    				case "Weather": 											return "Weather";
    				case "News": 												return "News";
    				case "Tools": 												return "Tools";
    				case "Entertainment": 										return "Entertainment";
    				case "Search": 												return "Search";
    				case "Sport": 												return "Sport";
    				case "Others": 												return "Others";
    				case "MORE": 										        return "MORE";
    				case "Widgets": 											return "Widgets";				
    				case "CATEGORY": 										    return "Category";
    				case "Retry": 												return "Retry";
    				case "Cancel": 												return "Cancel";
    				case "OK": 												    return "OK";				
    				case "Later": 												return "Later";
    				case "Please insert SIM for Verification.": 				return "Please insert SIM for verification.";
    				case "Phone memory full. Delete some items.":               return "Phone memory full. Delete some items.";
    				default:													return msgId;	
    			}
    		break;
    		case "de": //German
    			switch(msgId){
    				case "No Search Results": 									return "Keine Suchergebnisse.";
    				case "No data to display": 									return "Keine Daten zum Anzeigen.";
    				case "Network connection Error":							return "Netzwerk-<br>verbindungsfehler.";
    				case "Please check your network access": 					return "Netzzugriff überprüfen.";
    				case "Please input the word that you would like to search": return "Geben Sie das Wort ein, das Sie suchen möchten.";    				
    				case "Please do not use symbols":							return "Keine Symbole verwenden."; 		
    				case "Refresh": 											return "Aktualisieren...";
    				case "Category": 											return "Kategorie";
    				case "Top Recommended": 									return "Top empfohlen";
    				case "Most Downloaded": 									return "Am häufigsten heruntergeladen";
    				case "Latest": 												return "Aktuell";
    				case "All": 												return "Alle";
    				case "Weather": 											return "Wetter";
    				case "News": 												return "News";
    				case "Tools": 												return "Tools";
    				case "Entertainment": 										return "Unterhaltung";
    				case "Search": 												return "Suche";
    				case "Sport": 												return "Sport";
    				case "Others": 												return "Sonstiges";
    				case "MORE": 										        return "MEHR";
    				case "Widgets": 											return "Widgets";				
    				case "CATEGORY": 										    return "Kategorie";
    				case "Retry": 												return "Erneut versuchen";
    				case "Cancel": 												return "Abbrechen";
    				case "OK": 												    return "OK";				
    				case "Later": 												return "Später";     				
    				case "Please insert SIM for Verification.": 				return "Zur Überprüfung SIM-Karte einlegen.";
				    case "Phone memory full. Delete some items.":               return "Telefonspeicher voll. Einige Elemente löschen.";
    				default:													return msgId;	
    			}
    		break;
    		case "fr": //French
    			switch(msgId){
    				case "No Search Results": 									return "Aucun résultat de recherche.";
    				case "No data to display": 									return "Aucune donnée à afficher.";
    				case "Network connection Error":							return "Erreur connexion réseau.";
    				case "Please check your network access": 					return "Vérifiez l'accès au réseau.";
    				case "Please input the word that you would like to search": return "Saisissez le mot à rechercher.";    				
    				case "Please do not use symbols":							return "N'utilisez pas de symboles."; 		
    				case "Refresh": 											return "Actualisation...";
    				case "Category": 											return "Catégorie";
    				case "Top Recommended": 									return "Les plus recommandés";
    				case "Most Downloaded": 									return "Les plus téléchargés";
    				case "Latest": 												return "Les plus récents";
    				case "All": 												return "Tout";
    				case "Weather": 											return "Météo";
    				case "News": 												return "Actualités";
    				case "Tools": 												return "Outils";
    				case "Entertainment": 										return "Divertissement";
    				case "Search": 												return "Recherche";
    				case "Sport": 												return "Sport";
    				case "Others": 												return "Autres";
    				case "MORE": 										        return "PLUS DE";
    				case "Widgets": 											return "Widgets";				
    				case "CATEGORY": 										    return "Catégorie";
    				case "Retry": 												return "Reess.";
    				case "Cancel": 												return "Annuler";
    				case "OK": 												    return "OK";				
    				case "Later": 												return "Plus tard";     				
    				case "Please insert SIM for Verification.": 				return "Insérez la carte SIM pour la vérification.";
    				case "Phone memory full. Delete some items.":               return "Mémoire du téléphone saturée. Supprimez des éléments.";
    				default:													return msgId;	
    			}
    		break;
    		case "it": //Italian
    			switch(msgId){
    				case "No Search Results": 									return "Nessun risultato della ricerca.";
    				case "No data to display": 									return "Nessun dato da visualizzare.";
    				case "Network connection Error":							return "Errore di connessione di rete."; 
    				case "Please check your network access": 					return "Verificare accesso alla rete.";
    				case "Please input the word that you would like to search": return "Inserire la parola che si desidera ricercare.";    				
    				case "Please do not use symbols":							return "Non utilizzare simboli."; 		
    				case "Refresh": 											return "Aggiornamento...";
    				case "Category": 											return "Categoria";
    				case "Top Recommended": 									return "Consigliati";
    				case "Most Downloaded": 									return "Più scaricati";
    				case "Latest": 												return "Più recenti";
    				case "All": 												return "Tutto";
    				case "Weather": 											return "Meteo";
    				case "News": 												return "Notizie";
    				case "Tools": 												return "Strumenti";
    				case "Entertainment": 										return "Giochi";
    				case "Search": 												return "Cerca";
    				case "Sport": 												return "Sport";
    				case "Others": 												return "Altro";
    				case "MORE": 										        return "ALTRI";
    				case "Widgets": 											return "Widget";				
    				case "CATEGORY": 										    return "Categoria";
    				case "Retry": 												return "Riprova";
    				case "Cancel": 												return "Annulla";
    				case "OK": 												    return "OK";				
    				case "Later": 												return "Più tardi";     				
    				case "Please insert SIM for Verification.": 				return "Inserire SIM per verifica.";
    				case "Phone memory full. Delete some items.":               return "Memoria telefono piena. Eliminare alcuni elementi.";
    				default:													return msgId;	
    			}
    		break;
    		case "es": //Spanish
    			switch(msgId){
    				case "No Search Results": 									return "No se han encontrado resultados.";
    				case "No data to display": 									return "No hay datos que mostrar.";
    				case "Network connection Error":							return "Error de conexión de red.";
    				case "Please check your network access": 					return "Compruebe el acceso a la red.";
    				case "Please input the word that you would like to search": return "Introduzca la palabra que desee buscar.";    				
    				case "Please do not use symbols":							return "No utilice símbolos."; 		
    				case "Refresh": 											return "Actualizando...";
    				case "Category": 											return "Categoría";
    				case "Top Recommended": 									return "Los más recomendados";
    				case "Most Downloaded": 									return "Más descargados";
    				case "Latest": 												return "Más recientes";
    				case "All": 												return "Todos";
    				case "Weather": 											return "Clima";
    				case "News": 												return "Noticias";
    				case "Tools": 												return "Herramientas";
    				case "Entertainment": 										return "Entretenimiento";
    				case "Search": 												return "Buscar";
    				case "Sport": 												return "Deportes";
    				case "Others": 												return "Otros";
    				case "MORE": 										        return "MÁS";
    				case "Widgets": 											return "Widgets";				
    				case "CATEGORY": 										    return "Categoría";
    				case "Retry": 												return "Reintentar";
    				case "Cancel": 												return "Cancelar";
    				case "OK": 												    return "Aceptar";				
    				case "Later": 												return "Más tarde";     				
    				case "Please insert SIM for Verification.": 				return "Insertar SIM para su verificación.";
    				case "Phone memory full. Delete some items.":               return "Memoria del teléfono llena. Elimine algunos elementos.";
    				default:													return msgId;	
    			}
    		break;
    		case "nl": //Dutch
    			switch(msgId){
    				case "No Search Results": 									return "Geen zoekresultaten.";
    				case "No data to display": 									return "Geen gegevens om weer te geven.";
    				case "Network connection Error":							return "Netwerkverbindingsfout.";
    				case "Please check your network access": 					return "Controleer netwerktoegang.";
    				case "Please input the word that you would like to search": return "Typ het woord dat u wilt zoeken.";    				
    				case "Please do not use symbols":							return "Gebruik geen symbolen."; 		
    				case "Refresh": 											return "Vernieuwen...";
    				case "Category": 											return "Categorie";
    				case "Top Recommended": 									return "Meest aanbevolen";
    				case "Most Downloaded": 									return "Meeste downloads";
    				case "Latest": 												return "Laatste";
    				case "All": 												return "Alles";
    				case "Weather": 											return "Weer";
    				case "News": 												return "Nieuws";
    				case "Tools": 												return "Hulpmiddelen";
    				case "Entertainment": 										return "Entertainment";
    				case "Search": 												return "Zoeken";
    				case "Sport": 												return "Sport";
    				case "Others": 												return "Overige";
    				case "MORE": 										        return "MEER";
    				case "Widgets": 											return "Widgets";				
    				case "CATEGORY": 										    return "Categorie";
    				case "Retry": 												return "Opnieuw";
    				case "Cancel": 												return "Annuleren";
    				case "OK": 												    return "OK";				
    				case "Later": 												return "Later";     				
    				case "Please insert SIM for Verification.": 				return "Plaats SIM ter verificatie.";
    				case "Phone memory full. Delete some items.":               return "Telefoongeheugen vol. Wis enkele items.";
    				default:													return msgId;	
    			}
    		break;
    		case "pt": //Portuguese
    			switch(msgId){
    				case "No Search Results": 									return "Nenhuns resultados de procura.";
    				case "No data to display": 									return "Sem dados para apresentar.";
    				case "Network connection Error":							return "Erro de ligação à rede.";
    				case "Please check your network access": 					return "Verificar o acesso à rede.";
    				case "Please input the word that you would like to search": return "Introduza a palavra que quer procurar.";    				
    				case "Please do not use symbols":							return "Não utilize símbolos."; 		
    				case "Refresh": 											return "A actualizar...";
    				case "Category": 											return "Categoria";
    				case "Top Recommended": 									return "Mais recomendado";
    				case "Most Downloaded": 									return "Mais transferido";
    				case "Latest": 												return "Mais recentes";
    				case "All": 												return "Tudo";
    				case "Weather": 											return "Tempo";
    				case "News": 												return "Notícias";
    				case "Tools": 												return "Ferramentas";
    				case "Entertainment": 										return "Entretenimento";
    				case "Search": 												return "Procurar";
    				case "Sport": 												return "Desporto";
    				case "Others": 												return "Outros";
    				case "MORE": 										        return "MAIS";
    				case "Widgets": 											return "Widgets";				
    				case "CATEGORY": 										    return "Categoria";
    				case "Retry": 												return "Repetir";
    				case "Cancel": 												return "Cancelar";
    				case "OK": 												    return "OK";				
    				case "Later": 												return "Mais tar.";     				
    				case "Please insert SIM for Verification.": 				return "Inserir SIM para verificação.";
    				case "Phone memory full. Delete some items.":               return "Memória do telefone cheia. Eliminar alguns itens.";
    				default:													return msgId;	
    			}
    		break;
    		case "pl": //Polish
    			switch(msgId){
    				case "No Search Results": 									return "Brak wyników wyszukiwania.";
    				case "No data to display": 									return "Brak danych do wyświetlenia.";
    				case "Network connection Error":							return "Błąd połączenia sieciowego.";
    				case "Please check your network access": 					return "Sprawdź dostęp do sieci.";
    				case "Please input the word that you would like to search": return "Wpisz wyszukiwane słowo.";    				
    				case "Please do not use symbols":							return "Nie używaj symboli."; 		
    				case "Refresh": 											return "Odświeżanie...";
    				case "Category": 											return "Kategoria";
    				case "Top Recommended": 									return "Najczęściej zalecane";
    				case "Most Downloaded": 									return "Najczęściej pobierane";
    				case "Latest": 												return "Najnowsze";
    				case "All": 												return "Wszystkie";
    				case "Weather": 											return "Pogoda";
    				case "News": 												return "Wiadomości";
    				case "Tools": 												return "Narzędzia";
    				case "Entertainment": 										return "Rozrywka";
    				case "Search": 												return "Szukaj";
    				case "Sport": 												return "Sport";
    				case "Others": 												return "Inne";
    				case "MORE": 										        return "WIĘCEJ";
    				case "Widgets": 											return "Widgetów";				
    				case "CATEGORY": 										    return "Kategoria";
    				case "Retry": 												return "Ponów";
    				case "Cancel": 												return "Anuluj";
    				case "OK": 												    return "OK";				
    				case "Later": 												return "Później";     				
    				case "Please insert SIM for Verification.": 				return "Włóż kartę SIM do weryfikacji.";
    				case "Phone memory full. Delete some items.":               return "Pamięć telefonu pełna. Usuń niektóre elementy.";
    				default:													return msgId;	
    			}
    		break;
    		
    		default:
    			switch(msgId){
    				case "No Search Results": 									return "No search results.";
    				case "No data to display": 									return "No data to display.";
    				case "Network connection Error":							return "Network connection error.";
    				case "Please check your network access": 					return "Please check your network connection.";
    				case "Please input the word that you would like to search": return "Please input the word that you would like to search.";    				
    				case "Please do not use symbols":							return "Please do not use symbols."; 		
    				case "Refresh": 											return "Refreshing...";
    				case "Category": 											return "Category";
    				case "Top Recommended": 									return "Top recommended";
    				case "Most Downloaded": 									return "Most downloaded";
    				case "Latest": 												return "Latest";
    				case "All": 												return "All";
    				case "Weather": 											return "Weather";
    				case "News": 												return "News";
    				case "Tools": 												return "Tools";
    				case "Entertainment": 										return "Entertainment";
    				case "Search": 												return "Search";
    				case "Sport": 												return "Sport";
    				case "Others": 												return "Others";
    				case "MORE": 										        return "MORE";
    				case "Widgets": 											return "Widgets";				
    				case "CATEGORY": 										    return "Category";
    				case "Retry": 												return "Retry";
    				case "Cancel": 												return "Cancel";
    				case "OK": 												    return "OK";				
    				case "Later": 												return "Later";    				
    				case "Please insert SIM for Verification.": 				return "Please insert SIM for verification.";
    				case "Phone memory full. Delete some items.":               return "Phone memory full. Delete some items.";
    				default:													return msgId;	
    			}
    		break;    		
    	}
    }
    
    
    
    /**
     * 정해진 규칙에 따라 개행된 문자열을 반환한다
     * 
     * @param msgId 메세지 아이디
     * @return 개행된 번역 문구
     */
    function GetMessageMultiLine( msgId ) {
        
        var msg = GetMessage( msgId );
        var retStr;
        
        try {
            
            switch (g_lang) { //언어별 개행 규칙이 다를수 있으므로
                
            	case "en":
            	    retStr = convMultiLine( msg, 13, "-" );
            		break;
            		
            	case "de":
            	    retStr = convMultiLine( msg, 10, "-" );
            		break;
            		
            	case "fr":
            	    retStr = convMultiLine( msg, 10, "-" );
            		break;
            		
            	case "it":
            	    retStr = convMultiLine( msg, 10, "-" );
            		break;
            		
            	case "es":
            	    retStr = convMultiLine( msg, 10, "-" );
            		break;
            		
            	case "nl":
            	    retStr = convMultiLine( msg, 10, "-" );
            		break;
            		
            	case "pt":
            	    retStr = convMultiLine( msg, 10, "-" );
            		break;
            	
            	case "pl":
            	    retStr = convMultiLine( msg, 10, "-" );
            		break;
            	
            	case "cs":
            	    retStr = convMultiLine( msg, 10, "-" );
            		break;
    
            	default:
            	    retStr = msg;
            		break;
            }
        	
        } catch (e) {
        	retStr = msg;
        }
        
        return retStr;
    }
    
    /**
     * 언어별 스타일을 셋팅한다.
     * 
     * @param msgId 메세지 아이디
     * @return 개행된 번역 문구
     */
     
    function setStyleByLanguage() {        
        try {
            
            switch (g_lang) { //언어별 개행 규칙이 다를수 있으므로
            	/*	
            	case "de":
            	    document.getElementById("idleTitle03").setAttribute("class","two");
            		break;
            		
            	case "fr":
            	    document.getElementById("idleTitle02").setAttribute("class","two");
            		break;
            		
            	case "es":
            	    document.getElementById("idleTitle02").setAttribute("class","two");
            		break;
            		*/
            	
            	case "nl":
            	    document.getElementById("networkerrorMsg").style.fontSize = "20px";
            		break;
            		
            }
        	
        } catch (e) {
            alert(e.message());
        }
        
    }
    
    
    /**
     * 문자열을 개행하여 출력
     * 
     * @param orgStr 원본문자열
     * @param sPoint 개행위치 ( 중간 : 0 )
     * @param spChar 대체 문자
     * 
     * @return 개행 처리된 문자열
     */
    function convMultiLine( orgStr, sPoint, spChar ) {
        var str;
        var splitPoint = sPoint;
        
        var retVal;
        try {
            str = orgStr.replace(/^\s+|\s+$/g, ""); //trim
            
            if ( str.length <= splitPoint ) {
                retVal = str;
            } else {
                if ( splitPoint < 1 && str.length > 1 )
                    splitPoint = Math.floor( str.length / 2 );
                retVal = str.substr( 0, splitPoint ) + ( spChar ? spChar : "" ) + "<br/>" + str.substr( splitPoint );
            }
        } catch (e) {
            retVal = orgStr;
        }
        return retVal;
    }
    
    
    
    
    
    
    
    
    
    
    
    
    
    ��DCB:   �     
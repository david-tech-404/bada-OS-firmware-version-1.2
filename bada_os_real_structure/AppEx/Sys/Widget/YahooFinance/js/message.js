
/**
 * 다국어 메세지 처리
 * 
 * @param mesId 메세지 키
 * @return 번역 메세지
 */
function GetMessage( msgId ) {
    
	switch( getLanguage() ) {

		case "en":
			switch(msgId){
				case "Edit": 												return "Edit";
				case "Settings":											return "Settings";
				case "Search":												return "Search";
				case "Retry":												return "Retry";
				case "Network connection error":							return "Network connection error.";
				case "msg accesserror":										return "Please check your network connection.";
				case "Done":												return "Done";
				case "None":												return "None";
				case "Every 30 minutes":									return "Every 30 minutes";
				case "Every 1 hour":										return "Every 1 hour";
				case "Every 3 hours":										return "Every 3 hours";
				case "High":												return "High";
				case "Volume":												return "Volume";
				case "VolumeLine2":											return "Volume";
				case "Low":													return "Low";
				case "no stock":											return "No data to display.";
				case "No search results":									return "No search results.";
				case "updateTime":											return "Quotes delayed.";					
				case "nochart":												return "No chart data available.";
				case "OK": 													return "OK";
				case "Already registered": 									return "Already registered.";
				case "Cancel": 												return "Cancel";
				case "Enter data": 											return "Enter data";
				case "Auto scrolling":										return "Auto scrolling";
				case "noInputText":											return "Please input the word that you would like to search.";
				case "Markets":											    return "Markets";
				case "Refresh":                                             return "Refresh";
				case "Add":                                                 return "Add";
				case "More":                                                return "More";
				case "Delete":                                              return "Delete";
				case "Change orders":                                       return "Change order";
				case "NEWS":                                                return "NEWS";
				case "Market list":                                         return "Markets list";
				case "Auto refresh":                                        return "Auto refresh";
				case "Refreshing":                                          return "Refreshing...";
				case "Changed.":                                            return "Changed.";
				case "Last updated":                                        return "Last updated";
				case "No stock selected.":                                  return "No stock selected.";
				case "The maximum 20 stocks saved.":                        return "Maximum number of 20 stocks saved.";
				case "Select All":                                          return "Select All";
				case "Deleted.":                                            return "Deleted.";
				case "Select stock":                                        return "Select stock"; // v0.05 추가
				case "Loading...":                                          return "Loading..."; // v0.05 추가
				default:													return msgId;	
			}
		break;
		
		case "fr": //French
			switch(msgId){
                case "Edit":                                                return "Modifier";
                case "Settings":                                            return "Paramètres";
                case "Search":                                              return "Recherche";
                case "Retry":                                               return "Reess. ";
                case "Network connection error":                            return "Erreur connexion réseau.";
                case "msg accesserror":                                     return "Vérifiez l'accès au réseau.";
                case "Done":                                                return "OK";
                case "None":                                                return "Aucune";
                case "Every 30 minutes":                                    return "Toutes les 30 minutes";
                case "Every 1 hour":                                        return "Toutes les heures";
                case "Every 3 hours":                                       return "Toutes les 3 heures";
                case "High":                                                return "Haut";
                case "Volume":                                              return "Volume";
                case "VolumeLine2":                                         return "Volume";
                case "Low":                                                 return "Bas";
                case "no stock":                                            return "Aucune donnée à afficher.";
                case "No search results":                                   return "Aucun résultat de recherche.";
                case "updateTime":                                          return "Quotes delayed.";
                case "nochart":                                             return "Aucune donnée de tableau disponible.";
                case "OK":                                                  return "OK";
                case "Already registered":                                  return "Elément déjà enregistré.";
                case "Cancel":                                              return "Annuler";
                case "Enter data":                                          return "Entrer données";
                case "Auto scrolling":                                      return "Défilement auto.";
                case "noInputText":                                         return "Saisissez le mot à rechercher.";
                case "Markets":                                             return "Marchés";
                case "Refresh":                                             return "Actualiser";
                case "Add":                                                 return "Ajouter";
                case "More":                                                return "Plus";
                case "Delete":                                              return "Supprimer";
                case "Change orders":                                       return "Modifier l'ordre";
                case "NEWS":                                                return "Actualités";
                case "Market list":                                         return "Liste des marchés";
                case "Auto refresh":                                        return "Actualisation auto";
                case "Refreshing":                                          return "Actualisation...";
                case "Changed.":                                            return "Modifié.";
                case "Last updated":                                        return "Dernière mise à jour";
                case "No stock selected.":                                  return "Aucune action sélectionnée.";
                case "The maximum 20 stocks saved.":                        return "Nombre maximum d'actions enregistrées atteint (20).";
                case "Select All":                                          return "Sélectionner tout";
                case "Deleted.":                                            return "Supprimé.";
                case "Select stock":                                        return "Sélectionner action";// v0.05 추가
                case "Loading...":                                          return "Chargement...";// v0.05 추가
				default:													return msgId;	
			}
		break;
		
		case "de": //German
			switch(msgId){
                case "Edit":                                                return "Bearbeiten";
                case "Settings":                                            return "Einstellungen";
                case "Search":                                              return "Suche";
                case "Retry":                                               return "Erneut versuchen";
                case "Network connection error":                            return "Netzwerkver-<br/>bindungsfehler.";
                case "msg accesserror":                                     return "Netzzugriff überprüfen.";
                case "Done":                                                return "OK";
                case "None":                                                return "Ohne";
                case "Every 30 minutes":                                    return "Alle 30 Minuten";
                case "Every 1 hour":                                        return "Jede Stunde";
                case "Every 3 hours":                                       return "Alle 3 Stunden";
                case "High":                                                return "Hoch";
                case "Volume":                                              return "Volumen";
                case "VolumeLine2":                                         return "Volumen";
                case "Low":                                                 return "Niedrig";
                case "no stock":                                            return "Keine Daten zum Anzeigen.";
                case "No search results":                                   return "Keine Suchergebnisse.";
                case "updateTime":                                          return "Quotes delayed.";
                case "nochart":                                             return "Keine Diagrammdaten verfügbar.";
                case "OK":                                                  return "OK";
                case "Already registered":                                  return "Bereits registriert.";
                case "Cancel":                                              return "Abbrechen";
                case "Enter data":                                          return "Daten eingeben";
                case "Auto scrolling":                                      return "Automatischer Bildlauf";
                case "noInputText":                                         return "Geben Sie das Wort ein, das Sie suchen möchten.";
                case "Markets":                                             return "Märkte";
                case "Refresh":                                             return "Aktualis.";
                case "Add":                                                 return "Hinzufügen";
                case "More":                                                return "Optionen";
                case "Delete":                                              return "Löschen";
                case "Change orders":                                       return "Reihenfolge ändern";
                case "NEWS":                                                return "News";
                case "Market list":                                         return "Marktliste";
                case "Auto refresh":                                        return "Autom. Aktualis.";
                case "Refreshing":                                          return "Aktualisieren...";
                case "Changed.":                                            return "Geändert.";
                case "Last updated":                                        return "Zuletzt aktualisiert";
                case "No stock selected.":                                  return "Keine Aktien ausgewählt.";
                case "The maximum 20 stocks saved.":                        return "Maximale Anzahl an 20-Aktien gespeichert.";
                case "Select All":                                          return "Alle auswählen";
                case "Deleted.":                                            return "Gelöscht.";
                case "Select stock":                                        return "Aktie auswählen";// v0.05 추가
                case "Loading...":                                          return "Ladevorgang läuft";// v0.05 추가
				default:													return msgId;	
			}
		break;
		
		case "nl": //Dutch
			switch(msgId){
                case "Edit":                                                return "Wijzigen";
                case "Settings":                                            return "Instellingen";
                case "Search":                                              return "Zoeken";
                case "Retry":                                               return "Opnieuw";
                case "Network connection error":                            return "Fout bij verbinden met netwerk.";
                case "msg accesserror":                                     return "Controleer netwerktoegang.";
                case "Done":                                                return "Gereed";
                case "None":                                                return "Geen";
                case "Every 30 minutes":                                    return "Om de 30 minuten";
                case "Every 1 hour":                                        return "Elk uur";
                case "Every 3 hours":                                       return "Om de 3 uur";
                case "High":                                                return "Hoog";
                case "Volume":                                              return "Inhoudsmaat";
                case "VolumeLine2":                                         return "Inhoudsmaat";
                case "Low":                                                 return "Laag";
                case "no stock":                                            return "Geen gegevens om weer te geven.";
                case "No search results":                                   return "Geen zoekresultaten.";
                case "updateTime":                                          return "Quotes delayed.";
                case "nochart":                                             return "Geen diagramgegevens beschikbaar.";
                case "OK":                                                  return "OK";
                case "Already registered":                                  return "Reeds geregistreerd.";
                case "Cancel":                                              return "Annuleren";
                case "Enter data":                                          return "Gegevens ingeven";
                case "Auto scrolling":                                      return "Automatisch scrollen";
                case "noInputText":                                         return "Typ het woord dat u wilt zoeken.";
                case "Markets":                                             return "Markten";
                case "Refresh":                                             return "Vernieuw";
                case "Add":                                                 return "Toevoegen";
                case "More":                                                return "Meer";
                case "Delete":                                              return "Wissen";
                case "Change orders":                                       return "Volgorde wijzigen";
                case "NEWS":                                                return "Nieuws";
                case "Market list":                                         return "Marktlijst";
                case "Auto refresh":                                        return "Autom. Vernieuwen";
                case "Refreshing":                                          return "Vernieuwen...";
                case "Changed.":                                            return "Gewijzigd.";
                case "Last updated":                                        return "Laatst bijgewerkt";
                case "No stock selected.":                                  return "Geen aandelen geselecteerd.";
                case "The maximum 20 stocks saved.":                        return "Maximumaantal van 20 aandelen bereikt.";
                case "Select All":                                          return "Alles selecteren";
                case "Deleted.":                                            return "Gewist.";
                case "Select stock":                                        return "Aandelen selecteren";// v0.05 추가
                case "Loading...":                                          return "Laden...";// v0.05 추가
				default:													return msgId;	
			}
		break;
		
		case "it": //Italian
			switch(msgId){
                case "Edit":                                                return "Modifica";
                case "Settings":                                            return "Impostazioni";
                case "Search":                                              return "Cerca";
                case "Retry":                                               return "Riprova";
                case "Network connection error":                            return "Errore di connessione di rete.";
                case "msg accesserror":                                     return "Verificare accesso alla rete.";
                case "Done":                                                return "Fatto";
                case "None":                                                return "Mai";
                case "Every 30 minutes":                                    return "Ogni 30 minuti";
                case "Every 1 hour":                                        return "Ogni ora";
                case "Every 3 hours":                                       return "Ogni 3 ore";
                case "High":                                                return "Alto";
                case "Volume":                                              return "Volume";
                case "VolumeLine2":                                         return "Volume";
                case "Low":                                                 return "Basso";
                case "no stock":                                            return "Nessun dato da visualizzare.";
                case "No search results":                                   return "Nessun risultato della ricerca.";
                case "updateTime":                                          return "Quotes delayed.";
                case "nochart":                                             return "Dati grafico non disponibili.";
                case "OK":                                                  return "OK";
                case "Already registered":                                  return "Già registrata.";
                case "Cancel":                                              return "Annulla";
                case "Enter data":                                          return "Immetti dati";
                case "Auto scrolling":                                      return "Scorrimento automatico";
                case "noInputText":                                         return "Inserire la parola che si desidera ricercare.";
                case "Markets":                                             return "Mercati";
                case "Refresh":                                             return "Aggiorna";
                case "Add":                                                 return "Aggiungi";
                case "More":                                                return "Altro";
                case "Delete":                                              return "Elimina";
                case "Change orders":                                       return "Modifica ordine";
                case "NEWS":                                                return "Notizie";
                case "Market list":                                         return "Elenco mercati";
                case "Auto refresh":                                        return "Aggior. Automatico";
                case "Refreshing":                                          return "Aggiornamento...";
                case "Changed.":                                            return "Modificato.";
                case "Last updated":                                        return "Ultimo aggiornamento";
                case "No stock selected.":                                  return "Nessun titolo/nessuna azione selezionati.";
                case "The maximum 20 stocks saved.":                        return "Raggiunto numero massimo di 20 indici di borsa salvati.";
                case "Select All":                                          return "Seleziona tutto";
                case "Deleted.":                                            return "Eliminato.";
                case "Select stock":                                        return "Selez. Indice";// v0.05 추가, Seleziona indice di borsa //20100505 수정
                case "Loading...":                                          return "Caricamento";// v0.05 추가
				default:													return msgId;	
			}
		break;
		
		case "pt": //Portuguese
			switch(msgId){
                case "Edit":                                                return "Editar";
                case "Settings":                                            return "Definições";
                case "Search":                                              return "Procurar";
                case "Retry":                                               return "Repetir";
                case "Network connection error":                            return "Erro de ligação à rede.";
                case "msg accesserror":                                     return "Verificar o acesso à rede.";
                case "Done":                                                return "Concluído";
                case "None":                                                return "Nenhum";
                case "Every 30 minutes":                                    return "Cada 30 minutos";
                case "Every 1 hour":                                        return "Cada 1 hora";
                case "Every 3 hours":                                       return "Cada 3 horas";
                case "High":                                                return "Alto";
                case "Volume":                                              return "Volume";
                case "VolumeLine2":                                         return "Volume";
                case "Low":                                                 return "Baixo";
                case "no stock":                                            return "Sem dados para apresentar.";
                case "No search results":                                   return "Nenhuns resultados de procura.";
                case "updateTime":                                          return "Quotes delayed.";
                case "nochart":                                             return "Nenhum gráfico de dados disponível.";
                case "OK":                                                  return "OK";
                case "Already registered":                                  return "Já registado.";
                case "Cancel":                                              return "Cancelar";
                case "Enter data":                                          return "Introduzir dados";
                case "Auto scrolling":                                      return "Deslocamento automático";
                case "noInputText":                                         return "Introduza a palavra que quer procurar.";
                case "Markets":                                             return "Mercados";
                case "Refresh":                                             return "Actualizar";
                case "Add":                                                 return "Adicionar";
                case "More":                                                return "Mais";
                case "Delete":                                              return "Eliminar";
                case "Change orders":                                       return "Alterar ordem";
                case "NEWS":                                                return "Notícias";
                case "Market list":                                         return "Lista de mercados";
                case "Auto refresh":                                        return "Actualização auto";
                case "Refreshing":                                          return "A actualizar...";
                case "Changed.":                                            return "Alterado.";
                case "Last updated":                                        return "Última actualização";
                case "No stock selected.":                                  return "Sem acções seleccionadas.";
                case "The maximum 20 stocks saved.":                        return "Número máximo de 20 acções guardadas.";
                case "Select All":                                          return "Seleccionar tudo";
                case "Deleted.":                                            return "Eliminadas.";
                case "Select stock":                                        return "Seleccionar acção";// v0.05 추가
                case "Loading...":                                          return "A carregar";// v0.05 추가
				default:													return msgId;	
			}
		break;
		
		case "es": //Spanish
			switch(msgId){
                case "Edit":                                                return "Editar";
                case "Settings":                                            return "Ajustes";
                case "Search":                                              return "Buscar";
                case "Retry":                                               return "Reintentar";
                case "Network connection error":                            return "Error de conexión de red.";
                case "msg accesserror":                                     return "Compruebe el acceso a la red.";
                case "Done":                                                return "Finalizado";
                case "None":                                                return "Ninguno";
                case "Every 30 minutes":                                    return "Cada 30 minutos";
                case "Every 1 hour":                                        return "Cada hora";
                case "Every 3 hours":                                       return "Cada 3 horas";
                case "High":                                                return "Máximo";
                case "Volume":                                              return "Volumen";
                case "VolumeLine2":                                         return "Volumen";
                case "Low":                                                 return "Mínimo";
                case "no stock":                                            return "No hay datos que mostrar.";
                case "No search results":                                   return "No se han encontrado resultados.";
                case "updateTime":                                          return "Quotes delayed.";
                case "nochart":                                             return "No hay datos de gráfico disponibles.";
                case "OK":                                                  return "Aceptar";
                case "Already registered":                                  return "Ya registrada.";
                case "Cancel":                                              return "Cancelar";
                case "Enter data":                                          return "Introducir datos";
                case "Auto scrolling":                                      return "Desplazamiento automático";
                case "noInputText":                                         return "Introduzca la palabra que desee buscar.";
                case "Markets":                                             return "Mercados";
                case "Refresh":                                             return "Actualizar";
                case "Add":                                                 return "Añadir";
                case "More":                                                return "Más";
                case "Delete":                                              return "Eliminar";
                case "Change orders":                                       return "Cambiar orden";
                case "NEWS":                                                return "Noticias";
                case "Market list":                                         return "Lista de mercados";
                case "Auto refresh":                                        return "Actualización automática";
                case "Refreshing":                                          return "Actualizando...";
                case "Changed.":                                            return "Cambiado.";
                case "Last updated":                                        return "Último actualizado";
                case "No stock selected.":                                  return "No se ha seleccionado ningún índice bursátil sectorial.";
                case "The maximum 20 stocks saved.":                        return "Número máximo de 20 índices bursátiles guardados.";
                case "Select All":                                          return "Seleccionar todo";
                case "Deleted.":                                            return "Eliminado.";
                case "Select stock":                                        return "Seleccionar índice";// v0.05 추가
                case "Loading...":                                          return "Cargando...";// v0.05 추가
				default:													return msgId;	
			}
		break;
		
		case "pl": //Polish
			switch(msgId){
                case "Edit":                                                return "Edytuj";
                case "Settings":                                            return "Ustawienia";
                case "Search":                                              return "Szukaj";
                case "Retry":                                               return "Ponów";
                case "Network connection error":                            return "Błąd połączenia sieciowego.";
                case "msg accesserror":                                     return "Sprawdź dostęp do sieci.";
                case "Done":                                                return "Gotowe";
                case "None":                                                return "Brak";
                case "Every 30 minutes":                                    return "Co 30 min";
                case "Every 1 hour":                                        return "Co 1 godzinę";
                case "Every 3 hours":                                       return "Co 3 godz.";
                case "High":                                                return "Wysoka";
                case "Volume":                                              return "Objętość";
                case "VolumeLine2":                                         return "Objętość";
                case "Low":                                                 return "Niska";
                case "no stock":                                            return "Brak danych do wyświetlenia.";
                case "No search results":                                   return "Brak wyników wyszukiwania.";
                case "updateTime":                                          return "Quotes delayed.";
                case "nochart":                                             return "Dane wykresów niedostępne.";
                case "OK":                                                  return "OK";
                case "Already registered":                                  return "Już zarejestrowano.";
                case "Cancel":                                              return "Anuluj";
                case "Enter data":                                          return "Wpisz dane";
                case "Auto scrolling":                                      return "Automatyczne przewijanie";
                case "noInputText":                                         return "Wpisz wyszukiwane słowo.";
                case "Markets":                                             return "Rynki";
                case "Refresh":                                             return "Odśwież";
                case "Add":                                                 return "Dodaj";
                case "More":                                                return "Więcej";
                case "Delete":                                              return "Usuń";
                case "Change orders":                                       return "Zmień kolejność";
                case "NEWS":                                                return "Wiadomości";
                case "Market list":                                         return "Lista rynków";
                case "Auto refresh":                                        return "Autom. odświeżanie";
                case "Refreshing":                                          return "Odświeżanie...";
                case "Changed.":                                            return "Zmieniono.";
                case "Last updated":                                        return "Ostatnio uaktualniane";
                case "No stock selected.":                                  return "Nie wybrano giełdy.";
                case "The maximum 20 stocks saved.":                        return "Maksymalna liczba zapisanych akcji to 20.";
                case "Select All":                                          return "Zaznacz wszystko";
                case "Deleted.":                                            return "Usunięto.";
                case "Select stock":                                        return "Wybierz akcję";// v0.05 추가
                case "Loading...":                                          return "Ładuję...";// v0.05 추가
				default:													return msgId;	
			}
		break;
		
		case "ga": //Irish
			switch(msgId){
                case "Edit":                                                return "Cuir in eagar";
                case "Settings":                                            return "Socruithe";
                case "Search":                                              return "Cuardaigh";
                case "Retry":                                               return "Triail arís";
                case "Network connection error":                            return "Earráid leis an nasc líonra.";
                case "msg accesserror":                                     return "Seiceáil rochtain líonra.";
                case "Done":                                                return "Déanta";
                case "None":                                                return "Dada";
                case "Every 30 minutes":                                    return "Gach 30 nóiméad";
                case "Every 1 hour":                                        return "Gach 1 uair an chloig";
                case "Every 3 hours":                                       return "Gach 3 uair an chloig";
                case "High":                                                return "Uasphointe";
                case "Volume":                                              return "Toirt";
                case "VolumeLine2":                                         return "Toirt";
                case "Low":                                                 return "Íosphointe";
                case "no stock":                                            return "Níl sonraí ann le taispeáint.";
                case "No search results":                                   return "Níl torthaí cuardaigh ann.";
                case "updateTime":                                          return "Quotes delayed.";
                case "nochart":                                             return "Níl Sonraí Cairte ar Fáil.";
                case "OK":                                                  return "OK";
                case "Already registered":                                  return "Cláraithe cheana.";
                case "Cancel":                                              return "Cuir ar ceal";
                case "Enter data":                                          return "Iontráil sonraí";
                case "Auto scrolling":                                      return "Uathscrollú";
                case "noInputText":                                         return "Cuir isteach an focal ba mhaith leat a chuardach.";
                case "Markets":                                             return "Margaí";
                case "Refresh":                                             return "Athnuaigh";
                case "Add":                                                 return "Cuir leis";
                case "More":                                                return "Eile";
                case "Delete":                                              return "Scrios";
                case "Change orders":                                       return "Athraigh ord";
                case "NEWS":                                                return "Nuacht";
                case "Market list":                                         return "Liosta margaí";
                case "Auto refresh":                                        return "Athnuachan uathoibríoch";
                case "Refreshing":                                          return "Ag athnuachan...";
                case "Changed.":                                            return "Athraithe.";
                case "Last updated":                                        return "Nuashonraithe go deireanach";
                case "No stock selected.":                                  return "Níl stoic roghnaithe.";
                case "The maximum 20 stocks saved.":                        return "Uasmhéid na 20 stoc sábháilte.";
                case "Select All":                                          return "Roghnaigh gach";
                case "Deleted.":                                            return "Scriosta.";
                case "Select stock":                                        return "Roghnaigh stoc";
                case "Loading...":                                          return "Ag lódáil...";
				default:													return msgId;	
			}
		break;

		default:
			switch(msgId){				
				case "Edit": 												return "Edit";
				case "Settings":											return "Settings";
				case "Back":												return "Back";
				case "Stock Search":										return "Stock Search";
				case "Search":												return "Search";
				case "Retry":												return "Retry";
				case "Network connection error":							return "Network connection error.";
				case "msg accesserror":										return "Please check your network connection.";
				case "Done":												return "Done";
				case "None":												return "None";
				case "Every 30 minutes":									return "Every 30 minutes";
				case "Every 1 hour":										return "Every 1 hour";
				case "Every 3 hours":										return "Every 3 hours";
				case "High":												return "High";
				case "Volume":												return "Volume";
				case "VolumeLine2":											return "Volume";
				case "Low":													return "Low";
				case "no stock":											return "No data to display.";
				case "No search results":									return "No search results.";
				case "updateTime":											return "Quotes delayed.";					
				case "nochart":												return "No chart data available.";
				case "OK": 													return "OK";
				case "Already registered":	 								return "Already registered.";
				case "Cancel": 												return "Cancel";
				case "Enter data": 											return "Enter data";
				case "Auto scrolling":										return "Auto scrolling";
				case "noInputText":											return "Please input the word that you would like to search.";
				case "Markets":											    return "Markets";
				case "Refresh":                                             return "Refresh";
				case "Add":                                                 return "Add";
				case "More":                                                return "More";
				case "Delete":                                              return "Delete";
				case "Change orders":                                       return "Change order";
				case "NEWS":                                                return "NEWS";
				case "Market list":                                         return "Markets list";
				case "Auto refresh":                                        return "Auto refresh";
				case "Refreshing":                                          return "Refreshing...";
				case "Changed.":                                            return "Changed.";
				case "Last updated":                                        return "Last updated";
				case "No stock selected.":                                  return "No stock selected.";
				case "The maximum 20 stocks saved.":                        return "Maximum number of 20 stocks saved.";
				case "Select All":                                          return "Select All";
				case "Deleted.":                                            return "Deleted.";
				case "Select stock":                                        return "Select stock"; // v0.05 추가
				case "Loading...":                                          return "Loading..."; // v0.05 추가
				default:													return msgId;	
			}
		break;
	}
}DCB:   f  
   
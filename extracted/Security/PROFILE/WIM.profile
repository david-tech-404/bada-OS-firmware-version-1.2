# PKCS15 profile, generic information.

cardinfo  {
	label = "VWIM CARD";
	manufacturer = SISO;
	min-pin-length = 4;
	max-pin-length = 8;
}

PIN "user-pin" {
	attempts = 3;
}

PIN "so-pin" {
	attempts = 2;
	min-length = 6;
}
PIN "so-puk" {
	attempts = 2, 4;
	min-length = 6;
}

filesystem  {
	DF MF {
		path = 3F00;
		type = DF;

		EF DIR {
			type = EF;
			file-id = 2F00;
			size = 128;
			acl = "*=NONE";
		}

		DF "PKCS15-AppDF" {
			type = DF;
			file-id = 5015;
			aid = "A0:00:00:00:63:50:4B:43:53:2D:31:35";
			acl = "*=NONE";
			size = 5000;

			EF "PKCS15-ODF" {
				file-id = 5031;
				size = 128;
				ACL = "*=NONE";
			}

			EF "PKCS15-TokenInfo" {
				file-id = 5032;
				ACL = "*=NONE";
			}

			EF "PKCS15-AODF" {
				file-id = 4401;
				size = 128;
				ACL = "*=NEVER", "READ=NONE", "UPDATE=$SOPIN";
			}

			EF "PKCS15-PrKDF" {
				file-id = 4402;
				size = 128;
				acl = "*=NEVER", "READ=NONE", "UPDATE=$SOPIN";
			}

			EF "PKCS15-PuKDF" {
				file-id = 4403;
				size = 128;
				acl = "*=NEVER", "READ=NONE", "UPDATE=$SOPIN";
			}

			EF "PKCS15-CDF" {
				file-id = 4404;
				size = 128;
				acl = "*=NEVER", "READ=NONE", "UPDATE=$SOPIN";
			}
			EF "PKCS15-DODF" {
							file-id = 4405;
							size = 128;
							acl = "*=NEVER", "READ=NONE", "UPDATE=$SOPIN";
			}
			EF pinfile {
				file-id = 0000;
				record-length = 8;
				size = 64;
				ACL = "*=NEVER";
			}
			EF "template-auth-key1" {
				file-id = 0001;
				ACL = "*=NEVER";
			}
			
			EF "template-auth-key2" {
				file-id = 0002;
				ACL = "*=NEVER";
			}

			EF "template-private-Key1" {
				file-id = 020A;
				ACL = "*=NEVER", "READ=NONE", "CRYPTO=$PIN", "UPDATE=$PIN", "WRITE=$PIN";
			}
			EF "template-private-Key2" {
				file-id = 020B;
				ACL = "*=NEVER", "READ=NONE", "CRYPTO=$PIN", "UPDATE=$PIN", "WRITE=$PIN";
			}
			EF "template-peer-data" {
				file-id = 5000;
				ACL = "*=NEVER", "READ=NONE", "UPDATE=$PIN", "WRITE=$PIN";
			}
			EF "template-session-data" {
				file-id = 5001;
				ACL = "*=NEVER", "READ=NONE", "UPDATE=$PIN", "WRITE=$PIN";
			}
			EF "template-extractable-Key" {
				file-id = 7000;
				ACL = "*=NEVER", "READ=$PIN", "UPDATE=$PIN", "WRITE=$PIN";
			}

			EF "template-public-Key1" {
				file-id = 8000;
				ACL = "*=NONE";
			}
			EF "template-public-Key2" {
				file-id = 8001;
				ACL = "*=NONE";
			}
			EF "template-x509-certificate1" {
				file-id = 8100;
				ACL = "*=NONE";
			}
			EF "template-x509-certificate2" {
				file-id = 8101;
				ACL = "*=NONE";
			}
			EF "template-wtls-certificate1" {
				file-id = 9100;
				ACL = "*=NONE";
			}
			EF "template-wtls-certificate2" {
				file-id = 9101;
				ACL = "*=NONE";
			}
			EF "template-wtls-certificate3" {
				file-id = 9102;
				ACL = "*=NONE";
			}
			
						
		}
	}
}

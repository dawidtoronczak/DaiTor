"""Validation parity for the SYNTAX cross-client domain contract."""
import re
VERSION="syntax.domain/0.1"
TYPES={"NODE","RELATION","COMPLEX","SOURCE","RULE","CORPUS"}
VISIBILITY={"PRIVATE","SHARED","PUBLIC"}
EPISTEMIC={"FACT","HISTORICAL","MATHEMATICAL","TRADITIONAL","HYPOTHESIS","UNVERIFIED"}
_ID=re.compile(r"^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$")
def validate_record(record):
 errors=[]
 if not isinstance(record,dict): return {"valid":False,"errors":["RECORD_REQUIRED"]}
 if record.get("schema_version")!=VERSION: errors.append("SCHEMA_VERSION")
 if record.get("type") not in TYPES: errors.append("TYPE")
 if not _ID.fullmatch(str(record.get("id",""))): errors.append("ID")
 if not str(record.get("workspace_id","")).strip(): errors.append("WORKSPACE_ID")
 if not str(record.get("title","")).strip(): errors.append("TITLE")
 if record.get("visibility","PRIVATE") not in VISIBILITY: errors.append("VISIBILITY")
 if record.get("epistemic_status","UNVERIFIED") not in EPISTEMIC: errors.append("EPISTEMIC_STATUS")
 if record.get("type")=="RELATION" and (not record.get("from_id") or not record.get("to_id")): errors.append("RELATION_ENDPOINTS")
 if record.get("type")=="COMPLEX" and not isinstance(record.get("member_ids"),list): errors.append("COMPLEX_MEMBERS")
 return {"valid":not errors,"errors":errors}

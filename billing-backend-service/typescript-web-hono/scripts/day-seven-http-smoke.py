"""Synthetic local HTTP journey. Cookies/CSRF remain in memory and never enter reports."""
import http.cookiejar
import json
from pathlib import Path
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

origin = "http://127.0.0.1:3170"
jar = http.cookiejar.CookieJar()
client = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))

def request(path, body=None, form=False):
    headers = {}
    if body is not None:
        headers["Origin"] = origin
        headers["Content-Type"] = "application/x-www-form-urlencoded" if form else "application/json"
        if not form:
            headers["X-CSRF-Token"] = csrf
        body = (urllib.parse.urlencode(body) if form else json.dumps(body)).encode()
    req = urllib.request.Request(origin + path, data=body, headers=headers)
    try:
        response = client.open(req, timeout=15)
    except urllib.error.HTTPError as error:
        response = error
    with response:
        content = response.read()
        return response.status, json.loads(content) if "application/json" in response.headers.get("Content-Type", "") else None

request("/demo/sign-in?role=finance")
code, session = request("/auth/session")
assert code == 200
csrf = session["csrfToken"]
base = "/billing/v1/organizations/1"
assert request(base + "/checkout", {"plan": "PLUS", "interval": "month"})[0] == 201
assert request("/demo/confirm", {"organization": "1", "csrf": csrf, "delay": "0"}, form=True)[0] == 200
for _ in range(100):
    code, subscription = request(base + "/subscription")
    if code == 200 and subscription["currentPlan"] == "PLUS":
        break
    time.sleep(0.1)
else:
    raise AssertionError("Local fixture payment was not confirmed")
code, preview = request(base + "/cancellation")
assert code == 200 and preview["cancellation"] == "NOT_SCHEDULED"
post_code, result = request(base + "/cancellation", {"confirm": True, "expectedPeriodEnd": preview["periodEndsAt"]})
assert post_code == 503 and result["error"] == "CANCELLATION_OUTCOME_UNCERTAIN"
code, before = request(base + "/cancellation-commands")
assert code == 200 and len(before["commands"]) == 1 and before["commands"][0]["state"] == "UNCERTAIN"
assert request(base + "/cancellation")[1]["cancellation"] == "SCHEDULED"
code, after = request(base + "/cancellation-commands")
assert code == 200 and len(after["commands"]) == 1 and after["commands"][0]["state"] == "OBSERVED"
assert before["commands"][0]["commandKey"] == after["commands"][0]["commandKey"]
assert request(base + "/subscription")[1]["currentPlan"] == "PLUS"
finance_content_status = request(base + "/entitlement")[0]
cross_org_status = request("/billing/v1/organizations/2/cancellation-commands")[0]
assert finance_content_status == 403 and cross_org_status == 403
request("/demo/sign-in?role=developer")
developer_history_status = request(base + "/cancellation-commands")[0]
assert developer_history_status == 403
report = {"mode": "local-fixture", "realPaddleSandboxVerified": False, "transport": "real loopback HTTP, real IAM session and same-origin proxy",
          "postHttpStatus": post_code, "beforeReadback": before, "afterReadback": after, "paidAccess": "PLUS",
          "financeContentDenied": finance_content_status, "crossOrganizationDenied": cross_org_status,
          "developerHistoryDenied": developer_history_status, "credentialsRetained": False}
Path(sys.argv[1]).write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps({"postStatus": post_code, "before": before["commands"][0]["state"], "after": after["commands"][0]["state"], "commandCount": 1, "paidAccess": "PLUS"}))

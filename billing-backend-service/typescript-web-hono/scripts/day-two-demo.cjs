const {mkdtempSync,rmSync}=require('node:fs');const {tmpdir}=require('node:os');const {join}=require('node:path');
const scratch=mkdtempSync(join(tmpdir(),'teaql-day2-demo-'));
process.env.TEAQL_LOG_ENDPOINT=join(scratch,'runtime.jsonl');
require('ts-node/register');
const {fixture}=require('../tests/fixtures');
(async()=>{
 let f;
 try{
  f=await fixture();
  const before=await(await f.request(`/v1/organizations/${f.orgA}/entitlement`)).json();
  const checkout=await f.checkout();
  const event=f.event();const first=await(await f.post(event)).json();const duplicate=await(await f.post(event)).json();
  const after=await(await f.request(`/v1/organizations/${f.orgA}/entitlement`,'GET','developer')).json();
  const result={environment:'local-signed-fixture',realPaddleSandbox:false,
   model:'models/billing.xml',before,checkoutHttpStatus:checkout.status,first,duplicate,after,
   financeBillingStatus:(await f.request(`/v1/organizations/${f.orgA}/subscription`,'GET','finance')).status,
   financeDeveloperStatus:(await f.request(`/v1/organizations/${f.orgA}/entitlement`,'GET','finance')).status,
   developerBillingStatus:(await f.request(`/v1/organizations/${f.orgA}/subscription`,'GET','developer')).status,
   crossOrganizationStatus:(await f.request(`/v1/organizations/${f.orgB}/entitlement`,'GET','owner')).status,
   otherOrganization:await(await f.request(`/v1/organizations/${f.orgB}/entitlement`,'GET','outsider')).json()};
  console.log('DAY_TWO_RESULT='+JSON.stringify(result));
 }finally{if(f)await f.cleanup();rmSync(scratch,{recursive:true,force:true});}
})().catch(()=>{console.error('Day 2 demo failed');process.exitCode=1});
